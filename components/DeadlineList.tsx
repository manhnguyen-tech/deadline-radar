import { CalendarDays, CalendarPlus, Clock3, MapPin } from "lucide-react";
import { displayTime, type Deadline } from "../lib/domain";

export function DeadlineList({items,highlight}:{items:Deadline[];highlight:string}) {
  return <section aria-label="Lịch đã xác nhận">
    <div className="row scheduleTitle">
      <h2 className="line"><CalendarDays/>Lịch của tôi <span className="count">{items.length}</span></h2>
      <small>Giờ Hà Nội</small>
    </div>
    <div className="card list">
      {!items.length && <div className="empty">
        <CalendarPlus/><strong>Chưa có hạn nào</strong>
        <p>Dán thông báo và duyệt hạn đầu tiên để thêm vào lịch.</p>
      </div>}
      {items.map(item=><article key={item.id} className={highlight===item.id?"highlight":""}>
        <time dateTime={item.due+"+07:00"} aria-label={displayTime(item.due)}>
          <strong>{item.due.slice(8,10)}</strong>{item.due.slice(5,7)}/{item.due.slice(0,4)}
        </time>
        <div className="grow"><h3>{item.task}</h3>
          <small>{item.course} · {item.section ? "Lớp "+item.section : "Toàn học phần"}</small>
          <small className="line"><MapPin/>{item.place || "Chưa rõ nơi thực hiện"}</small>
          <details className="source"><summary>Nguồn · {item.source}</summary><p>{item.quote}</p></details>
        </div>
        <strong className="line hour"><Clock3/>{item.due.slice(11)}</strong>
      </article>)}
    </div>
  </section>;
}
