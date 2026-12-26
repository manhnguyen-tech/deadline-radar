import { CalendarCheck, ChevronRight, CopyMinus, Inbox, ListChecks, MailOpen } from "lucide-react";
import { canApprove, type Feed, type Notice } from "../lib/feed";

export function Overview({sources,feed,total,read,accepted}:{
  sources:Notice[]; feed:Feed|null; total:number; read:Set<string>; accepted:Set<string>
}) {
  // Count a message only once, even if it produced several proposals.
  const filtered=new Set(feed?.chatter.map(n=>n.id));
  const kept=new Set<string>();
  for(const p of feed?.proposals ?? []) {
    p.evidence.forEach(({notice},index)=>{
      if(index || (p.decision.kind==="duplicate" && !accepted.has(p.id))) filtered.add(notice.id);
      else kept.add(notice.id);
    });
  }
  for(const id of kept) filtered.delete(id);
  const steps=[
    {label:"Tin đến",value:sources.length,icon:Inbox},
    {label:"Trùng / rác",value:filtered.size,icon:CopyMinus},
    {label:"Đã đọc",value:sources.filter(n=>read.has(n.id)).length,icon:MailOpen},
    {label:"Chờ duyệt",value:feed?.proposals.filter(canApprove).length ?? 0,icon:ListChecks},
    {label:"Trong lịch",value:total,icon:CalendarCheck}
  ];
  return <ol className="overview card" aria-label="Tổng quan xử lý tin">
    {steps.map(({label,value,icon:Icon},index)=><li key={label}>
      <Icon className="stepIcon"/><div><span>{label}</span><strong>{value}</strong></div>
      {index<steps.length-1 && <ChevronRight className="stepArrow"/>}
    </li>)}
  </ol>;
}
