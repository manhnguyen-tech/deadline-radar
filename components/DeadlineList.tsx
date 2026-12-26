import { useEffect, useLayoutEffect, useState } from "react";
import { CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight, Info, Clock3, History, MapPin, Quote, Timer } from "lucide-react";
import { classLabel, displayTime, type Deadline, type Entry } from "../lib/domain";
import { canApprove, type Proposal } from "../lib/feed";
import { Sheet } from "./Sheet";

const hanoi = new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Ho_Chi_Minh"});
const weekdays = ["T2","T3","T4","T5","T6","T7","CN"];
function monthDates(month:string) {
  const start = new Date(month+"-01T00:00Z");
  const offset = (start.getUTCDay()+6)%7;
  const end = new Date(start);
  end.setUTCMonth(start.getUTCMonth()+1,0);
  const size = Math.ceil((end.getUTCDate()+offset)/7)*7;
  return Array.from({length:size},(_,i)=>{
    const date = new Date(start);
    date.setUTCDate(i-offset+1);
    return date.toISOString().slice(0,10);
  });
}

function difference(from:string,to:string) {
  const minutes = (Date.parse(to+"Z")-Date.parse(from+"Z"))/60000;
  const parts = [[Math.floor(minutes/1440),"ngày"],[Math.floor(minutes%1440/60),"giờ"],[minutes%60,"phút"]];
  return "+"+parts.filter(([value])=>value).map(pair=>pair.join(" ")).join(" ");
}
function kind(item:Entry) {
  if(item.examClass || /^thi\b/i.test(item.task)) return "Thi";
  if(/^đăng ký/i.test(item.task)) return "Đăng ký";
  return /^(báo cáo|bài |nộp |đồ án)/i.test(item.task) ? "Nộp bài" : "Hạn";
}
function tone(item:Entry) {
  const label=kind(item);
  return label==="Thi" ? "exam" : label==="Đăng ký" ? "signup" : "taskDue";
}

type Mark={id:string; entry:Entry; state:"saved"|"pending"|"old"|"changed"};
export function DeadlineList({items,savedId,proposals,open,acknowledge,locate}:{
  items:Deadline[];savedId:string;proposals:Proposal[];open:(id:string)=>void;acknowledge:(id:string)=>void;locate?:{id:string}
}) {
  const today=hanoi.format(new Date());
  const [month,setMonth]=useState<string>();
  const [target,setTarget]=useState<{id:string}>();
  const [detail,setDetail]=useState("");
  const selected=items.find(d=>d.id===detail);
  const changes=items.filter(d=>d.previousDue).sort((a,b)=>b.approved.localeCompare(a.approved));
  const pending=proposals.filter(canApprove);
  const focus=items.find(d=>d.id===savedId);
  const nearest=items.find(d=>d.due>=today) ?? items.at(-1);
  const shown=month ?? (nearest?.due ?? pending[0]?.item.due ?? today).slice(0,7);
  const [year,number]=shown.split("-").map(Number);
  useEffect(()=>{
    if(focus) {
      setMonth(focus.due.slice(0,7));
      setTarget(undefined);
    }
  },[focus?.id,focus?.due]);
  function navigate(next:string) {
    setMonth(next);
    setTarget(undefined);
  }
  function jump(item:Deadline) {
    setMonth(item.due.slice(0,7));
    setTarget({id:item.id});
  }
  // The destination button may belong to a month React has not mounted yet.
  useLayoutEffect(()=>{
    if(!target) return;
    const chip=document.getElementById("event-"+target.id);
    chip?.focus({preventScroll:true});
    chip?.scrollIntoView({block:"nearest",inline:"nearest"});
    if(chip && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      chip.animate([{transform:"translateY(-4px)"},{transform:"translateY(0)"}],{duration:320});
  },[target]);
  useEffect(()=>{
    const item=items.find(d=>d.id===locate?.id);
    if(item) jump(item);
  },[locate]);
  const days=new Map<string,Mark[]>();
  function add(mark:Mark) {
    const day=mark.entry.due.slice(0,10);
    const events=days.get(day) ?? [];
    events.push(mark);
    days.set(day,events);
  }
  for(const entry of items) {
    const {id,previousDue,acknowledged}=entry;
    const changed=previousDue && !acknowledged;
    if(changed) add({id,entry:{...entry,due:previousDue},state:"old"});
    add({id,entry,state:changed?"changed":"saved"});
  }
  for(const p of pending) add({id:p.id,entry:p.item,state:"pending"});

  return <div className="calendar">
    <section className="card month" aria-label="Lịch tháng">
      <div className="row monthHead">
        <h2 className="line" aria-live="polite"><CalendarDays/>Tháng {number}, {year}</h2>
        <div className="line monthNav">
          <button onClick={()=>navigate(today.slice(0,7))}>Hôm nay</button>
          {[-1,1].map(step=><button className="square" key={step} aria-label={step<0?"Tháng trước":"Tháng sau"}
            onClick={()=>navigate(new Date(Date.UTC(year,number-1+step,1)).toISOString().slice(0,7))}>
            {step<0?<ChevronLeft/>:<ChevronRight/>}
          </button>)}
        </div>
      </div>
      <div className="week">{weekdays.map(day=><span key={day}>{day}</span>)}</div>
      <div className="dates">
        {monthDates(shown).map(date=>{
          const outside=!date.startsWith(shown);
          const entries=outside ? [] : days.get(date) ?? [];
          return <div className={outside?"day outside":"day"} key={date}>
            <span className="dateNumber" aria-current={date===today?"date":undefined}>{Number(date.slice(-2))}</span>
            {entries.sort((a,b)=>a.entry.due.localeCompare(b.entry.due)).map(({entry,id,state})=>{
              const title=({saved:"Đã lưu",pending:"Chờ duyệt",old:"Hạn cũ",changed:"Hạn mới"})[state]
                +" · "+entry.task+" · "+displayTime(entry.due);
              const saved=state==="saved" || state==="changed";
              return <button key={state+id} id={saved?"event-"+id:undefined} title={title} aria-label={title}
                className={["event",state,tone(entry),saved && target?.id===id?"located":saved && savedId===id?"justSaved":""].join(" ")}
                onClick={()=>state==="pending"?open(id):setDetail(id)}>
                <span>{state==="old"?"Hạn cũ":kind(entry)}</span>
                <b>{entry.due.slice(11)}<Info/></b>
              </button>;
            })}
          </div>;
        })}
      </div>
      <div className="legend">
        <span>Đã lưu</span><span>Chờ duyệt</span>{changes.some(d=>!d.acknowledged) && <span>Đã đổi</span>}
        <small className="line"><Clock3/>Giờ Hà Nội</small>
      </div>
    </section>

    {changes.length>0 && <section className="card changes">
      <div className="row sectionHead"><h2 className="line"><History/>Lịch thay đổi</h2><small>Lần đổi gần nhất của mỗi việc</small></div>
      {changes.map(item=><div className={"change "+tone(item)+(item.acknowledged?" known":"")} key={item.id}>
        <strong>{item.task}<small>{item.course} · {classLabel(item)}</small></strong>
        <div><small>Lịch cũ</small><s>{displayTime(item.previousDue!)}</s></div>
        <div><small>Lịch mới</small><b>{displayTime(item.due)}</b></div>
        <div className="delta">{difference(item.previousDue!,item.due)}</div>
        <div className="line">
          <button onClick={()=>jump(item)}>Xem</button>
          {item.acknowledged?<small className="line"><Check/>Đã biết</small>:
            <button className="plain accent" onClick={()=>{setTarget(undefined);acknowledge(item.id);}}>Đã biết</button>}
        </div>
      </div>)}
    </section>}

    <section className="card agenda" aria-label="Lịch đã xác nhận">
      <div className="row sectionHead">
        <h2 className="line"><Timer/>Deadline <span className="count">{items.length}</span></h2>
        <small>Tất cả các tháng</small>
      </div>
      {!items.length && <p className="empty">Duyệt hạn để thêm vào lịch.</p>}
      {items.map(item=><article key={item.id} className={tone(item)+(target?.id===item.id || savedId===item.id?" highlight":"")}>
        <div className="grow">
          <button className="plain locate" onClick={()=>jump(item)} title="Tìm trên lịch">
            <span className="grow"><strong>{item.task}</strong><small>{item.course} · {classLabel(item)}</small></span>
            <time dateTime={item.due+"+07:00"}>{displayTime(item.due)}</time><ChevronRight/>
          </button>
          <div className="meta">
            <small className="line"><MapPin/>{item.place || "Chưa rõ nơi thực hiện"}</small>
            <details className="source">
              <summary aria-label={"Nguồn · "+item.source}><Quote/>{item.source}<ChevronDown/></summary>
              <p>{item.quote}</p>
            </details>
          </div>
        </div>
      </article>)}
    </section>
    {selected && <Sheet title="Chi tiết lịch" close={()=>setDetail("")} calendar>
      <h3 className="reviewTask">{selected.task}</h3>
      <p>{selected.course} · {classLabel(selected)} · {selected.place || "Chưa rõ nơi thực hiện"}</p>
      <div className="compare">
        {selected.previousDue && <div><small>Hạn cũ</small><s>{displayTime(selected.previousDue)}</s></div>}
        <div className="proposed"><small>{selected.examClass?"Giờ thi":"Hạn đã lưu"}</small><strong className="accent">{displayTime(selected.due)}</strong></div>
      </div>
      <blockquote><strong>Câu gốc · {selected.source}</strong><p>{selected.quote}</p></blockquote>
    </Sheet>}
  </div>;
}
