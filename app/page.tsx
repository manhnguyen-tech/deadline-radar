"use client";

import { useEffect, useRef, useState } from "react";
import { CalendarSearch, CircleCheck, ChevronRight, ChevronDown, ClipboardPaste, GraduationCap, Radar, RotateCcw } from "lucide-react";
import { initialCalendar, modes, type Mode } from "../fixtures/demo";
import { initialProfile } from "../lib/domain";
import { buildFeed, canApprove, emptyReview, readBatch, type Notice } from "../lib/feed";
import { examUrl } from "../lib/fami";
import { LiveStatus } from "../components/LiveStatus";
import { useSources } from "../lib/useSources";
import { useFami } from "../lib/useFami";
import { ClassFeed } from "../components/ClassFeed";
import { commitItem, visible } from "../lib/match";
import { useCalendar } from "../lib/store";
import { Profile } from "../components/Profile";
import { Overview } from "../components/Overview";
import { DeadlineList } from "../components/DeadlineList";
import { NoticeInput } from "../components/NoticeInput";
import { ExtensionPrompt } from "../components/ExtensionPrompt";
import { ReviewPanel } from "../components/ReviewPanel";

export default function Page() {
  const [mode,setMode] = useState<Mode>();
  useEffect(()=>{
    let current:Mode = "Cá nhân";
    try {
      const last = sessionStorage.getItem("radar-mode");
      current = modes.find(m=>m===last) ?? current;
    } catch { /* Browsers can block session storage. */ }
    setMode(current);
  },[]);
  if (!mode) return <main role="status">Đang mở lịch…</main>;
  return <Workspace key={mode} mode={mode} switchMode={next=>{
    try {sessionStorage.setItem("radar-mode",next);} catch { /* Keep selection in memory. */ }
    setMode(next);
  }}/>;
}

function Workspace({mode,switchMode}:{mode:Mode;switchMode:(next:Mode)=>void}) {
  const demo = mode!=="Cá nhân";
  const {data,save,error,blocked} = useCalendar(mode);
  const {profile,deadlines} = data;
  const [draft,setDraft] = useState(profile || initialProfile);
  const [panel,setPanel] = useState<"profile"|"review"|null>(profile?null:"profile");
  const [text,setText] = useState("");
  const [example,setExample] = useState<number|null>(null);
  const [busy,setBusy] = useState(false);
  const [compact,setCompact] = useState(false);
  const [notices,setNotices] = useState<Notice[]>([]);
  const [review,setReview] = useState(emptyReview);
  const [selected,setSelected] = useState("");
  const imports=useSources(profile);
  const exams=useFami(imports.ref,demo?null:profile);
  const sources=[...notices,...imports.bulletins,...imports.notices,...(exams?.notices ?? [])];
  const feed=profile && buildFeed(sources,profile,deadlines,review);
  const items=profile?visible(deadlines,profile):[];
  const [read,setRead]=useState(new Set<string>());
  const [accepted,setAccepted]=useState(new Set<string>());
  const [locate,setLocate]=useState<{id:string}>();
  function markRead(ids:string[]) {
    setRead(last=>new Set([...last,...ids]));
  }
  const proposal=feed?.proposals.find(p=>p.id===selected);
  const resume=notices.length===1 && !!selected && /^(line-|sample:)/.test(selected) && !review.skipped.includes(selected);
  const [message,setMessage] = useState("");
  const [savedId,setSavedId] = useState("");
  const [undoData,setUndoData] = useState<typeof data | null>(null);
  const request = useRef(0);
  function resetInputReview() {
    const keepExternal=(ids:Set<string>)=>new Set([...ids].filter(id=>!/^(line-|sample)/.test(id)));
    setRead(keepExternal);
    setAccepted(keepExternal);
    setReview({
      edits:Object.fromEntries(Object.entries(review.edits).filter(([id])=>!/^(line-|sample:)/.test(id))),
      skipped:review.skipped.filter(id=>!/^(line-|sample:)/.test(id))
    });
  }
  function invalidate() {
    request.current++;
    setBusy(false);setCompact(false);setNotices([]);setSelected("");setSavedId("");resetInputReview();setMessage("");
  }
  function input(value:string,index:number|null) {
    invalidate();setText(value);setExample(index);
  }
  async function analyze(ai:boolean) {
    if (!profile) return setPanel("profile");
    if (!text.trim()) {
      setMessage("Dán thông báo hoặc chọn ví dụ mẫu để phân tích.");
      document.getElementById("notice")?.focus();
      return;
    }
    if (text.length>6000) {
      setMessage("Đoạn tin vượt 6.000 ký tự. Hãy chia thành các đoạn ngắn hơn.");
      return;
    }
    if (resume) return setPanel("review");
    if (notices.length>1) {
      setCompact(true);
      document.getElementById("feed-title")?.focus();
      return;
    }
    const id=++request.current;
    setBusy(true);setMessage("");setSavedId("");
    await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
    if(id!==request.current) return;
    const batch=readBatch(text,example,profile.term);
    if(ai && batch.length===1 && example===null) {
      const notice=batch[0];
      notice.method="Theo quy tắc · Gemini không có kết quả hợp lệ";
      try {
        const response=await fetch("/api/extract",{
          method:"POST",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({text:text.trim()}),signal:AbortSignal.timeout(8000)
        });
        const normalized=response.ok && await response.json();
        const item=typeof normalized==="string" && readBatch(normalized,null,profile.term)[0]?.items[0];
        if(item) {
          notice.items=[{...item,quote:text.trim()}];
          notice.method="Gemini AI · Đối chiếu với câu gốc trước khi lưu";
          delete notice.warning;
        }
      } catch { /* Keep the local result on timeout or network failure. */ }
      if(id!==request.current) return;
    }
    const result=buildFeed(batch,profile,deadlines);
    setBusy(false);setNotices(batch);resetInputReview();
    if (batch.length===1) {
      const first=result.proposals.find(p=>p.decision.kind!=="excluded") ?? result.proposals[0];
      markRead([batch[0].id]);
      open(first?.id ?? "empty");
    } else {
      setSelected("");setCompact(true);
      document.getElementById("feed-title")?.focus();
    }
  }
  function open(id:string) {
    const match=feed?.proposals.find(p=>p.id===id);
    if(match) markRead([...match.evidence,...match.conflicts].map(e=>e.notice.id));
    setSelected(id);setPanel("review");
  }
  function finish(notice:string) {
    setPanel(null);setSelected("");setMessage(notice);
  }
  function approve() {
    if(!proposal || proposal.skipped) return;
    const {item,decision}=proposal;
    const next=commitItem(item,decision,deadlines);
    if(next===deadlines) return;
    if(save({...data,deadlines:next})) {
      setUndoData(data);
      setAccepted(last=>new Set([...last,proposal.id]));
      setSavedId(next.at(-1)!.id);
      finish(decision.kind==="new"?"Đã lưu hạn vào lịch.":"Đã cập nhật hạn.");
    }
  }
  function approveMany(ids:string[]) {
    const selectedProposals=feed?.proposals.filter(p=>ids.includes(p.id) && canApprove(p) && !p.skipped) ?? [];
    if(!selectedProposals.length) return;
    const next=selectedProposals.reduce((calendar,p)=>commitItem(p.item,p.decision,calendar),deadlines);
    if(save({...data,deadlines:next})) {
      setUndoData(data);
      setAccepted(last=>new Set([...last,...selectedProposals.map(p=>p.id)]));
      setSavedId(next.at(-1)?.id ?? "");
      finish(`Đã lưu ${selectedProposals.length} hạn vào lịch.`);
    }
  }
  function undoLastSave() {
    if(!undoData || !save(undoData)) return;
    setUndoData(null);setAccepted(new Set());setSavedId("");setSelected("");
    setMessage("Đã hoàn tác cập nhật lịch.");
  }
  const composer=<NoticeInput count={compact?notices.length:0} expand={()=>setCompact(false)} text={text}
    setText={input} example={example} busy={busy} resume={resume} run={analyze}/>;
  return <div className={panel==="review"?"workspace split":"workspace"}>
    <header><div className="row bar">
      <h1 className="line brand"><Radar/><span>Deadline Radar</span></h1>
      {profile && <div className="context">HUST · {profile.faculty} · Kỳ {profile.term}</div>}
      {demo ? <div className="line modes">
        <div className="switcher">
          <GraduationCap/>
          <select aria-label="Hồ sơ đang dùng" value={mode} onChange={e=>switchMode(e.target.value as Mode)}>
            {modes.map(m=><option key={m} value={m}>{m==="Cá nhân"?"Lịch cá nhân":"Lớp mẫu "+m}</option>)}
          </select>
          <ChevronDown/>
        </div>
        <button className="plain square" title="Đặt lại ví dụ" aria-label="Đặt lại ví dụ" onClick={()=>{
          if(save(initialCalendar(mode))) {setLocate(undefined);input("",null);setMessage("Đã đặt lại ví dụ cho lớp "+mode+".");}
        }}><RotateCcw/></button>
      </div> : <button id="profile" onClick={()=>{request.current++;setBusy(false);setPanel("profile");}}><GraduationCap/>Lớp của tôi</button>}
    </div></header>
    <main>
      <Overview sources={sources} feed={feed} total={items.length} read={read} accepted={accepted}/>
      <div className="inbox">
        {!demo && <ExtensionPrompt/>}
        {blocked && <p role="alert">Không đọc được dữ liệu đã lưu. Kiểm tra quyền lưu trữ và tải lại trang.</p>}
        {profile && <div id="radar-teams" data-profile={imports.key} data-exams={!demo} ref={imports.ref}>
          <LiveStatus imports={imports} feed={feed} />
        </div>}
        {imports.active ? <details className="manual" open={!!text}>
          <summary><ClipboardPaste/>Dán thông báo khác<ChevronDown/></summary>{composer}
        </details> : composer}
        {savedId ? <div className="confirmation row">
          <span className="line" role="status"><CircleCheck/>{message}</span>
          <div className="line">
            {undoData && <button className="plain" onClick={undoLastSave}>Hoàn tác</button>}
            <button className="plain" onClick={()=>setLocate({id:savedId})}><CalendarSearch/>Xem lịch</button>
          </div>
        </div> : <div role="status">{message}</div>}
        {!panel && error && <p role="alert">{error}</p>}
        {!demo && profile && <div className="fami">
          <small><a href={examUrl} target="_blank" rel="noreferrer">Lịch thi FAMI</a> · <span aria-live="polite">
            {exams?.status ?? "Trên Chrome, mở tiện ích Radar và chọn Nhập lịch thi."}
          </span></small>
          <details className="sources">
            <summary><ChevronRight/>Nhập tin từ web và ứng dụng</summary>
            <p>Mở mỗi nguồn trong một tab Chrome riêng. Bấm tiện ích Radar rồi chọn theo dõi. Giữ Radar và các tab nguồn mở.</p>
            <p>Nhập thông báo từ <a href="https://fami.hust.edu.vn/sohoa" target="_blank" rel="noreferrer">FAMI Số hóa</a> ·
              <a href="https://e.hust.edu.vn/students/news" target="_blank" rel="noreferrer">Quản lý đào tạo</a> ·
              <a href="https://e.hust.edu.vn/students" target="_blank" rel="noreferrer">eHUST</a>
              hoặc thư đang mở trên <a href="https://outlook.office.com/mail/" target="_blank" rel="noreferrer">Outlook</a>.
              Theo dõi Outlook chỉ lấy trích đoạn Hộp thư đến. Vẫn có thể nhập thủ công phần bôi đen.</p>
            <p>Theo dõi nhiều nhóm trên <a href="https://teams.microsoft.com/" target="_blank" rel="noreferrer">Teams</a> hoặc
              <a href="https://www.messenger.com/" target="_blank" rel="noreferrer">Messenger</a>. Mỗi nhóm dùng một tab.</p>
          </details>
        </div>}
        {feed && <ClassFeed listening={imports.active?imports.chat:""} feed={feed} open={open} markRead={markRead}
          locate={id=>setLocate({id})} acceptAll={approveMany}/>}
      </div>
      <DeadlineList key={imports.key} items={items} savedId={savedId} proposals={feed?.proposals ?? []}
        open={open} locate={locate} acknowledge={id=>{
          if(save({...data,deadlines:deadlines.map(d=>d.id===id?{...d,acknowledged:true}:d)})) {
            setSavedId("");setMessage("Đã bỏ đánh dấu thay đổi trên lịch.");
          }
        }}/>
    </main>
    {panel==="profile" && <Profile value={draft} change={setDraft} close={()=>setPanel(null)} error={error}
      demo={()=>switchMode("162345")} save={p=>{
        if(save({...data,profile:p})) {
          invalidate();setRead(new Set());setAccepted(new Set());setLocate(undefined);setReview(emptyReview);setDraft(p);setPanel(null);setMessage("Đã lưu hồ sơ.");
        }
      }}/>}
    {panel==="review" && feed && <ReviewPanel feed={feed} proposal={proposal} close={()=>setPanel(null)}
      skip={()=>{
        setReview({...review,skipped:[...review.skipped,selected]});
        setSavedId("");finish("Đã bỏ qua. Lịch không đổi.");
      }} approve={approve} edit={part=>setReview({...review,edits:{
        ...review.edits,[selected]:{...review.edits[selected],...part}
      }})} error={error}/>}
  </div>;
}
