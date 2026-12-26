"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ClipboardPaste, GraduationCap, Radar, Radio, RotateCcw } from "lucide-react";
import { initialCalendar, modes, type Mode } from "../fixtures/demo";
import { initialProfile } from "../lib/domain";
import { buildFeed, emptyReview, readBatch, type Notice } from "../lib/feed";
import { acceptsFami } from "../lib/fami";
import { useTeams } from "../lib/useTeams";
import { useFami } from "../lib/useFami";
import { ClassFeed } from "../components/ClassFeed";
import { commitItem, visible } from "../lib/match";
import { useCalendar } from "../lib/store";
import { Profile } from "../components/Profile";
import { DeadlineList } from "../components/DeadlineList";
import { NoticeInput } from "../components/NoticeInput";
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
  const live=!demo && !!profile && acceptsFami(profile);
  const {article,retry}=useFami(live);
  const includeLive=live && example!==0;
  const teams=useTeams(profile);
  const sources=[...teams.notices,...notices];
  if(includeLive && article) sources.push(article);
  const feed=profile && buildFeed(sources,profile,deadlines,review);
  const proposal=feed?.proposals.find(p=>p.id===selected);
  const resume=notices.length===1 && !!selected && !/^(fami:|teams-)/.test(selected) && !review.skipped.includes(selected);
  const [message,setMessage] = useState("");
  const [highlight,setHighlight] = useState("");
  const request = useRef(0);
  useEffect(()=>{
    if(!highlight) return;
    const timer=setTimeout(()=>setHighlight(""),1800);
    return ()=>clearTimeout(timer);
  },[highlight]);
  function resetInputReview() {
    setReview({
      edits:Object.fromEntries(Object.entries(review.edits).filter(([id])=>/^(fami:|teams-)/.test(id))),
      skipped:review.skipped.filter(id=>/^(fami:|teams-)/.test(id))
    });
  }
  function invalidate() {
    request.current++;
    setBusy(false);setCompact(false);setNotices([]);setSelected("");resetInputReview();setMessage("");
  }
  function input(value:string,index:number|null) {
    invalidate();setText(value);setExample(index);
  }
  async function analyze() {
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
    setBusy(true);setMessage("");
    await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
    if(id!==request.current) return;
    const batch=readBatch(text,example,profile.term);
    const result=buildFeed(batch,profile,deadlines);
    setBusy(false);setNotices(batch);resetInputReview();
    if (batch.length===1) {
      const first=result.proposals.find(p=>p.decision.kind!=="excluded") ?? result.proposals[0];
      open(first?.id ?? "empty");
    } else {
      setSelected("");setCompact(true);
      document.getElementById("feed-title")?.focus();
    }
  }
  function open(id:string) {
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
      setHighlight(next.at(-1)!.id);
      finish(decision.kind==="new"?"Đã lưu hạn vào lịch.":"Đã cập nhật hạn.");
    }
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
          if(save(initialCalendar(mode))) {input("",null);setMessage("Đã đặt lại ví dụ cho lớp "+mode+".");}
        }}><RotateCcw/></button>
      </div> : <button id="profile" onClick={()=>{request.current++;setBusy(false);setPanel("profile");}}><GraduationCap/>Lớp của tôi</button>}
    </div></header>
    <main>
      <div className="inbox">
        {blocked && <p role="alert">Không đọc được dữ liệu đã lưu. Kiểm tra quyền lưu trữ và tải lại trang.</p>}
        {profile && <div id="radar-teams" data-profile={teams.key} ref={teams.ref}>
          {teams.status && <div className="row teams card">
            <small className="line" aria-live="polite"><Radio/>{teams.status} · {teams.notices.length} tin</small>
            {teams.active && <button onClick={teams.stop}>Dừng theo dõi</button>}
          </div>}
        </div>}
        {teams.active ? <details className="manual" open={!!text}>
          <summary><ClipboardPaste/>Dán thông báo khác<ChevronDown/></summary>{composer}
        </details> : composer}
        <div role="status">{message}</div>
        {!panel && error && <p role="alert">{error}</p>}
        {includeLive && <div className="line fami">
          {article ? <small>FAMI · <a href={article.url} target="_blank" rel="noreferrer">Đăng ký nguyện vọng {profile.term}</a> · đăng {article.published}</small>
            : article===null ? <>
              <small>Chưa đọc được FAMI. Bạn vẫn có thể dán tin.</small>
              <button onClick={retry}>Thử lại</button>
            </> : <small>Đang đọc thông báo FAMI…</small>}
        </div>}
        {feed && <ClassFeed listening={teams.active} feed={feed} open={open}/>}
      </div>
      <DeadlineList items={profile?visible(deadlines,profile):[]} highlight={highlight}/>
    </main>
    {panel==="profile" && <Profile value={draft} change={setDraft} close={()=>setPanel(null)} error={error}
      demo={()=>switchMode("162345")} save={p=>{
        if(save({...data,profile:p})) {
          invalidate();setReview(emptyReview);setDraft(p);setPanel(null);setMessage("Đã lưu hồ sơ.");
        }
      }}/>}
    {panel==="review" && feed && <ReviewPanel feed={feed} proposal={proposal} close={()=>setPanel(null)}
      skip={()=>{
        setReview({...review,skipped:[...review.skipped,selected]});
        finish("Đã bỏ qua. Lịch không đổi.");
      }} approve={approve} edit={part=>setReview({...review,edits:{
        ...review.edits,[selected]:{...review.edits[selected],...part}
      }})} error={error}/>}
  </div>;
}
