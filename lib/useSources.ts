import { useEffect,useMemo,useRef,useState } from "react";
import type { Profile } from "./domain";
import type { Notice } from "./feed";
import { extract } from "./extract";
import { mergeBulletins,readBulletins } from "./bulletins";

type Connection={id:number;name:string;active:boolean;status:string;time:string;count:number};
const clock=()=>new Date().toLocaleTimeString("vi-VN",{timeZone:"Asia/Ho_Chi_Minh"});

export function useSources(profile:Profile|null) {
  const ref=useRef<HTMLDivElement>(null);
  const key=useMemo(()=>crypto.randomUUID(),[profile]);
  const [connections,setConnections]=useState<Connection[]>([]);
  const [notices,setNotices]=useState<Notice[]>([]);
  const [bulletins,setBulletins]=useState<ReturnType<typeof readBulletins>>([]);
  useEffect(()=>{
    setConnections([]);
    setNotices([]);
    setBulletins([]);
    const element=ref.current;
    if(!profile || !element) return;
    const term=profile.term;
    function importPosts(event:Event) {
      if(!(event instanceof CustomEvent) || typeof event.detail!=="string") return;
      let rows;
      try {rows=JSON.parse(event.detail);} catch {return;}
      if(!Array.isArray(rows) || rows.length>100) return;
      const incoming=readBulletins(rows,term,profile?.courses);
      if(!incoming.length || incoming.length!==rows.length) return;
      setBulletins(last=>mergeBulletins(last,incoming));
      event.preventDefault();
    }
    const live=new Map<number,Connection>();
    function update(connection:Connection) {
      live.set(connection.id,connection);
      setConnections([...live.values()]);
    }
    function receive(event:Event) {
      if(!(event instanceof CustomEvent) || typeof event.detail!=="string") return;
      let data;
      try {data=JSON.parse(event.detail);} catch {return;}
      if(data?.type==="stop" && !data.id) {
        for(const c of live.values()) if(c.active) update({...c,active:false,status:"Mất kết nối · Bật lại"});
        return;
      }
      if(!Number.isSafeInteger(data?.id)) return;
      const id=data.id, time=clock();
      if(data.type==="start" && typeof data.chat==="string") {
        update({id,name:data.chat,active:true,status:"Đang theo dõi",count:0,time});
        return;
      }
      const c=live.get(id);
      if(!c?.active) return;
      if(data.type==="stop") {
        update({...c,active:false,status:String(data.reason || "Đã dừng theo dõi")});
      } else if(data.type==="ping") {
        update({...c,time,status:data.offline?"Mất mạng":"Đang theo dõi"});
      } else if(data.type==="scan" && element?.dataset.exams==="true" && Array.isArray(data.rows)) {
        const rows=data.rows.slice(0,100);
        const status=String(data.issue || "Đang theo dõi");
        if(rows.length) {
          if(data.exams) element.dispatchEvent(new CustomEvent("radar-exams",{detail:JSON.stringify(rows)}));
          else {
            const incoming=readBulletins(rows,term,profile?.courses);
            setBulletins(last=>mergeBulletins(last,incoming));
          }
        }
        update({...c,time,status,count:data.count ?? rows.length});
      } else if(data.type==="batch" && Array.isArray(data.messages)) {
        const chat=c.name;
        const incoming:Notice[]=[];
        for(const text of data.messages.slice(0,100)) {
          if(typeof text!=="string" || !text.trim() || text.length>6000) continue;
          const parsed=extract(text,null,term);
          if(!parsed.warning && !parsed.items.length) continue;
          incoming.push({...parsed,text,id:chat+"-"+crypto.randomUUID(),method:chat+" · Theo quy tắc",
            items:parsed.items.map(item=>({...item,source:chat==="Teams"?"Teams Web":chat}))});
        }
        setNotices(last=>[...last,...incoming.filter(n=>!last.some(old=>old.method===n.method && old.text===n.text))].slice(-500));
        update({...c,count:c.count+incoming.length,time});
      }
    }
    element.addEventListener("radar-import",receive);
    element.addEventListener("radar-bulletins",importPosts);
    return ()=>{
      element.removeEventListener("radar-import",receive);
      element.removeEventListener("radar-bulletins",importPosts);
    };
  },[profile]);
  const active=connections.filter(c=>c.active);
  return {connections,active:active.length>0,chat:[...new Set(active.map(c=>c.name))].join(", "),
    notices,bulletins,ref,key,stop:(id:number)=>document.dispatchEvent(new CustomEvent("radar-stop",{detail:id}))};
}
