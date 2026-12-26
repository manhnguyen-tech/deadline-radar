import { CalendarDays, CalendarPlus, ChevronDown, Clock3, MapPin, Quote } from "lucide-react";
import { displayTime, type Deadline } from "../lib/domain";

export function DeadlineList({items,highlight}:{items:Deadline[];highlight:string}) {
  return <section className="card calendar" aria-label="Lịch đã xác nhận">
    <div className="row sectionHead">
      <h2 className="line"><CalendarDays/>Lịch của tôi {items.length>0 && <span className="count">{items.length}</span>}</h2>
      <small className="line"><Clock3/>Giờ Hà Nội</small>
    </div>
    <div className="list">
      {!items.length && <div className="empty">
        <CalendarPlus/><p>Duyệt hạn để thêm vào lịch.</p>
      </div>}
      {items.map(item=><article key={item.id} className={highlight===item.id?"highlight":""}>
        <time dateTime={item.due+"+07:00"} aria-label={displayTime(item.due)}>
          <span>{item.due.slice(5,7)}/{item.due.slice(0,4)}</span>
          <strong>{item.due.slice(8,10)}</strong>
        </time>
        <div className="grow">
          <div className="row task"><h3>{item.task}</h3><strong>{item.due.slice(11)}</strong></div>
          <small>{item.course} · {item.section ? "Lớp "+item.section : "Toàn học phần"}</small>
          <div className="meta">
            <small className="line"><MapPin/>{item.place || "Chưa rõ nơi thực hiện"}</small>
            <details className="source">
              <summary aria-label={"Nguồn · "+item.source}><Quote/>{item.source}<ChevronDown/></summary>
              <p>{item.quote}</p>
            </details>
          </div>
        </div>
      </article>)}
    </div>
  </section>;
}
