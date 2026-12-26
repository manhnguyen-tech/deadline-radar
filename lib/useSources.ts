import { useEffect,useMemo,useRef,useState } from "react";
import type { Profile } from "./domain";
import type { Notice } from "./feed";
import { extract } from "./extract";
import { mergeBulletins,readBulletins } from "./bulletins";

type Session={active:boolean;chat:string;notices:Notice[]};
const empty:Session={active:false,chat:"",notices:[]};

export function useSources(profile:Profile|null) {
  const ref=useRef<HTMLDivElement>(null);
  const key=useMemo(()=>crypto.randomUUID(),[profile]);
  const [session,setSession]=useState(empty);
  const [bulletins,setBulletins]=useState<ReturnType<typeof readBulletins>>([]);
  useEffect(()=>{
    setSession(empty);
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
    let chat="";
    function receive(event:Event) {
      if(!(event instanceof CustomEvent) || typeof event.detail!=="string") return;
      let data;
      try {data=JSON.parse(event.detail);} catch {return;}
      if(data?.type==="start") {
        chat=data.chat==="Messenger"?"Messenger":"Teams";
        const source=chat;
        setSession(last=>({active:true,chat:source,notices:last.notices.filter(n=>!n.id.startsWith(source+"-"))}));
      } else if(data?.type==="stop") {
        chat="";
        setSession(last=>last.active ? {...last,active:false} : last);
      } else if(chat && data?.type==="batch" && Array.isArray(data.messages)) {
        const incoming:Notice[]=[];
        for(const text of data.messages.slice(0,100)) {
          if(typeof text!=="string" || !text.trim() || text.length>6000) continue;
          const parsed=extract(text,null,term);
          if(!parsed.warning && !parsed.items.length) continue;
          incoming.push({...parsed,text,id:chat+"-"+crypto.randomUUID(),method:chat+" · Theo quy tắc",
            items:parsed.items.map(item=>({...item,source:chat==="Teams"?"Teams Web":chat}))});
        }
        setSession(last=>last.active ? {...last,notices:[...last.notices,...incoming].slice(0,200)} : last);
      }
    }
    element.addEventListener("radar-import",receive);
    element.addEventListener("radar-bulletins",importPosts);
    return ()=>{
      element.removeEventListener("radar-import",receive);
      element.removeEventListener("radar-bulletins",importPosts);
    };
  },[profile]);
  const status=session.chat && session.chat+(session.active?" · Đang theo dõi nhóm đã chọn":" · Đã dừng theo dõi");
  const count=session.notices.filter(n=>n.id.startsWith(session.chat+"-")).length;
  return {...session,status,count,bulletins,ref,key,stop:()=>document.dispatchEvent(new Event("radar-stop"))};
}
