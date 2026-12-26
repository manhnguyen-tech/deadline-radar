import { Sources } from "./Sources";
import { CalendarSearch, Info, ChevronRight, Inbox, MailOpen } from "lucide-react";
import { classLabel, displayTime } from "../lib/domain";
import { canApprove, type Feed, type Proposal } from "../lib/feed";

export function ClassFeed({feed,open,listening,markRead,locate,acceptAll}:{markRead:(ids:string[])=>void;locate:(id:string)=>void;listening:string;feed:Feed;open:(id:string)=>void;acceptAll:(ids:string[])=>void}) {
  const {proposals,chatter,warnings,bulletins}=feed;
  const active=proposals.filter(p=>!p.skipped);
  const ready=active.filter(canApprove);
  const verify=active.filter(p=>p.decision.kind==="verify");
  const excluded=active.filter(p=>p.decision.kind==="excluded");
  const done=active.filter(p=>p.decision.kind==="duplicate");
  const skipped=proposals.filter(p=>p.skipped);
  function onRead(ids:string[]) {
    return (event:React.SyntheticEvent<HTMLDetailsElement>)=>{
      if(event.currentTarget.open) markRead(ids);
    };
  }
  function bulletin(n:Feed["bulletins"][number]) {
    return <details key={n.id} onToggle={onRead([n.id])}>
      <summary><ChevronRight/><span className="grow">{n.title || n.text.slice(0,100)+(n.text.length>100?"…":"")}
        <small>{n.references?.map(r=>r.source).join(" · ")}</small></span></summary>
      <div className="evidence"><p className="postText">{n.text}</p>
        {n.warning && <p>{n.warning}</p>}<small><Sources notice={n}/></small>
      </div>
    </details>;
  }
  function row(p:Proposal) {
    const {item,decision}=p;
    const saved=decision.kind==="duplicate" && decision.current;
    return <div className="noticeRow" key={p.id}>
      <button className="feedRow" onClick={()=>saved?locate(saved.id):open(p.id)} title={saved?"Tìm trên lịch":"Xem đề xuất"}>
      <span className="grow">
        <strong>{item.task}</strong>
        <small>{item.course} · {classLabel(item)}
          {!p.evidence[0].notice.id.startsWith("line-") && " · "+item.source}</small>
        {!canApprove(p) && decision.kind!=="duplicate" && !p.skipped && <small>{decision.reason}</small>}
      </span>
      <span className="due">{item.due?displayTime(item.due).replace(" · "," "):"Thiếu hạn"}
        {canApprove(p) && <small className="accent">{decision.kind==="update"?"Gia hạn":"Hạn mới"}</small>}
      </span>{saved?<CalendarSearch/>:<ChevronRight/>}
    </button>
      {saved && <button className="square plain" title="Xem đề xuất"
        aria-label={"Xem đề xuất · "+item.task} onClick={()=>open(p.id)}><Info/></button>}
    </div>;
  }
  return <section aria-labelledby="feed-title" className="card feed">
    <div className="row sectionHead">
      <h2 className="line" id="feed-title" tabIndex={-1}><Inbox/>Thông báo theo lớp</h2>
      <div className="line">
        <span className={ready.length?"badge":"sr"}>{ready.length} cần duyệt</span>
        {ready.length>1 && <button className="primary" onClick={()=>acceptAll(ready.map(p=>p.id))}>Nhận các mục rõ ràng ({ready.length})</button>}
      </div>
    </div>
    {!proposals.length && !warnings.length && !chatter.length && !bulletins.length ?
      <div className="empty">
        <MailOpen/><p>{listening?"Đang chờ tin từ "+listening+"…":"Dán tin rồi chọn Phân tích để xem kết quả."}</p>
      </div> :
      <div className="groups">
        {ready.map(row)}
        {verify.length+warnings.length>0 && <details onToggle={onRead(warnings.filter(n=>!n.references).map(n=>n.id))}>
          <summary><ChevronRight/>Cần xác minh ({verify.length+warnings.length})</summary>
          {verify.map(row)}
          {warnings.map(n=>n.references?bulletin(n):<div className="evidence" key={n.id}><strong>{n.text}</strong>
            <p>{n.method} · {n.warning}</p></div>)}
        </details>}
        {bulletins.length>0 && <details>
          <summary><ChevronRight/>Thông báo ({bulletins.length})</summary>
          {bulletins.map(bulletin)}
        </details>}
        {excluded.length>0 && <details><summary><ChevronRight/>Không áp dụng ({excluded.length})</summary>{excluded.map(row)}</details>}
        {chatter.length>0 && <details onToggle={onRead(chatter.map(n=>n.id))}><summary><ChevronRight/>Ngoài lề ({chatter.length})</summary>
          {chatter.map(n=><p className="evidence" key={n.id}>{n.text}</p>)}
        </details>}
        {done.length>0 && <details><summary><ChevronRight/>Đã có trong lịch ({done.length})</summary>{done.map(row)}</details>}
        {skipped.length>0 && <details><summary><ChevronRight/>Đã bỏ qua ({skipped.length})</summary>{skipped.map(row)}</details>}
      </div>}
  </section>;
}
