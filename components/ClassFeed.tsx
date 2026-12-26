import { ChevronRight, Inbox } from "lucide-react";
import { displayTime } from "../lib/domain";
import { canApprove, type Feed, type Proposal } from "../lib/feed";

export function ClassFeed({feed,open,listening}:{listening:boolean;feed:Feed;open:(id:string)=>void}) {
  const {proposals,chatter,warnings}=feed;
  const active=proposals.filter(p=>!p.skipped);
  const ready=active.filter(canApprove);
  const verify=active.filter(p=>p.decision.kind==="verify");
  const excluded=active.filter(p=>p.decision.kind==="excluded");
  const done=active.filter(p=>p.decision.kind==="duplicate");
  const skipped=proposals.filter(p=>p.skipped);
  function row(p:Proposal) {
    const {item,decision}=p;
    return <button key={p.id} className="feedRow" onClick={()=>open(p.id)}>
      <span className="grow">
        <strong>{item.task}</strong>
        <small>{item.course} · {item.section?"Lớp "+item.section:"Toàn học phần"} · {item.source}</small>
        {!canApprove(p) && !p.skipped && <small>{decision.reason}</small>}
      </span>
      <span className="due">{item.due?displayTime(item.due):"Thiếu hạn"}
        {canApprove(p) && <small className="accent">{decision.kind==="update"?"Gia hạn":"Hạn mới"}</small>}
      </span><ChevronRight/>
    </button>;
  }
  return <section aria-labelledby="feed-title" className="feed">
    <div className="row scheduleTitle">
      <h2 className="line" id="feed-title" tabIndex={-1}><Inbox/>Bản tin theo lớp</h2>
      <span className="badge">{ready.length} cần duyệt</span>
    </div>
    {!proposals.length && !warnings.length && !chatter.length ?
      <p className="hint">{listening?"Đang chờ tin về hạn trong nhóm Teams đã chọn.":"Chưa có tin. Dán tin hoặc chọn ví dụ mẫu. Khi tải lại trang, bạn cần dán lại tin."}</p> :
      <div className="card">
        {!ready.length && <p className="hint">Không có việc cần duyệt.</p>}
        {ready.map(row)}
        {verify.length+warnings.length>0 && <details>
          <summary><ChevronRight/>Cần xác minh ({verify.length+warnings.length})</summary>
          {verify.map(row)}
          {warnings.map(n=><div className="evidence" key={n.id}><strong>{n.text}</strong>
            <p>{n.method} · {n.warning}</p></div>)}
        </details>}
        {excluded.length>0 && <details><summary><ChevronRight/>Không áp dụng ({excluded.length})</summary>{excluded.map(row)}</details>}
        {chatter.length>0 && <details><summary><ChevronRight/>Ngoài lề ({chatter.length})</summary>
          {chatter.map(n=><p className="evidence" key={n.id}>{n.text}</p>)}
        </details>}
        {done.length>0 && <details><summary><ChevronRight/>Đã có trong lịch ({done.length})</summary>{done.map(row)}</details>}
        {skipped.length>0 && <details><summary><ChevronRight/>Đã bỏ qua ({skipped.length})</summary>{skipped.map(row)}</details>}
      </div>}
  </section>;
}
