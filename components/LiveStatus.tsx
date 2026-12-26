import {useEffect,useRef,useState} from "react";
import {Radio} from "lucide-react";
import type {useSources} from "../lib/useSources";
import {canApprove,type Feed} from "../lib/feed";

function badge(count:number) {
  document.dispatchEvent(new CustomEvent("radar-count",{detail:count}));
}

export function LiveStatus({imports,feed}:{imports:ReturnType<typeof useSources>;feed:Feed|null}) {
  const {connections,active,stop}=imports;
  const seen=useRef(new Set<string>());
  const [unread,setUnread]=useState(0);
  const [permission,setPermission]=useState<NotificationPermission>();
  useEffect(()=>{
    if("Notification" in window) setPermission(Notification.permission);
    seen.current.clear();
    setUnread(0);
    return ()=>badge(0);
  },[imports.key]);
  useEffect(()=>{
    if(!feed || !active) return;
    const fresh=(id:string)=>{
      if(seen.current.has(id) || id.startsWith("line-") || id.startsWith("sample")) return false;
      seen.current.add(id);
      return true;
    };
    const deadlines=feed.proposals.filter(p=>canApprove(p) && fresh(p.id)).length;
    const total=deadlines+[...feed.warnings,...feed.bulletins].filter(n=>fresh(n.id)).length+
      feed.proposals.filter(p=>p.decision.kind==="verify" && fresh(p.id)).length;
    if(!total) return;
    setUnread(n=>n+total);
    if(document.hidden && permission==="granted") {
      try {
        const alert=new Notification("Deadline Radar",{tag:"radar",body:total+" tin mới · "+deadlines+" hạn cần duyệt"});
        alert.onclick=()=>{window.focus();alert.close();};
      } catch { /* The count remains visible in Radar if the OS blocks notifications. */ }
    }
  },[feed,active,permission]);
  useEffect(()=>badge(unread),[unread]);
  if(!connections.length) return null;
  return <section className="card teams" aria-label="Nguồn cập nhật">
    <div className="row">
      <strong className="line"><Radio/>Cập nhật trực tiếp</strong>
      {!!unread && <button onClick={()=>setUnread(0)}>{unread} tin mới · Đã xem</button>}
    </div>
    {connections.map(c=><div className="row" key={c.id}>
      <small>{c.name}{connections.filter(x=>x.name===c.name).length>1 && " #"+(connections.filter(x=>x.name===c.name).indexOf(c)+1)}
        {" · "}{c.status} · {c.count} tin · {c.time}</small>
      {c.active && <button title={"Dừng "+c.name} onClick={()=>stop(c.id)}>Dừng theo dõi</button>}
    </div>)}
    {active && permission==="default" && <button onClick={async()=>setPermission(await Notification.requestPermission())}>Bật thông báo Chrome</button>}
    {active && permission==="denied" && <small>Chrome đang chặn thông báo. Tin mới vẫn hiện trong Radar.</small>}
  </section>;
}
