import { useEffect,useMemo,useRef,useState } from "react";
import type { Profile } from "./domain";
import type { Notice } from "./feed";
import { extract } from "./extract";

type Session={active:boolean;status:string;notices:Notice[]};
const empty:Session={active:false,status:"",notices:[]};

export function useTeams(profile:Profile|null) {
  const ref=useRef<HTMLDivElement>(null);
  const key=useMemo(()=>crypto.randomUUID(),[profile]);
  const [session,setSession]=useState(empty);
  useEffect(()=>{
    setSession(empty);
    const element=ref.current;
    if(!profile || !element) return;
    const term=profile.term;
    function receive(event:Event) {
      if(!(event instanceof CustomEvent) || typeof event.detail!=="string") return;
      let data;
      try {data=JSON.parse(event.detail);} catch {return;}
      if(data?.type==="start") {
        setSession({active:true,status:"Teams · Đang theo dõi nhóm đã chọn",notices:[]});
      } else if(data?.type==="stop") {
        setSession(last=>last.active ? {...last,active:false,status:"Teams · Đã dừng theo dõi"} : last);
      } else if(data?.type==="batch" && Array.isArray(data.messages)) {
        const incoming:Notice[]=[];
        for(const text of data.messages.slice(0,100)) {
          if(typeof text!=="string" || !text.trim() || text.length>6000) continue;
          const parsed=extract(text,null,term);
          if(!parsed.warning && !parsed.items.length) continue;
          incoming.push({...parsed,text,id:"teams-"+crypto.randomUUID(),method:"Teams · Theo quy tắc",
            items:parsed.items.map(item=>({...item,source:"Teams Web"}))});
        }
        setSession(last=>last.active ? {...last,notices:[...last.notices,...incoming].slice(0,100)} : last);
      }
    }
    element.addEventListener("radar-import",receive);
    return ()=>element.removeEventListener("radar-import",receive);
  },[profile]);
  return {...session,ref,key,stop:()=>document.dispatchEvent(new Event("radar-stop"))};
}
