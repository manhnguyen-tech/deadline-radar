import { useEffect, useState, type RefObject } from "react";
import type { Profile } from "./domain";
import { readExams } from "./fami";

export function useFami(ref:RefObject<HTMLDivElement|null>,profile:Profile|null) {
  const [batch,setBatch]=useState<ReturnType<typeof readExams>>();
  useEffect(()=>{
    setBatch(undefined);
    const element=ref.current;
    if(!element || !profile) return;
    function receive(event:Event) {
      if(!(event instanceof CustomEvent) || typeof event.detail!=="string") return;
      let rows;
      try {rows=JSON.parse(event.detail);} catch {return;}
      if(profile && Array.isArray(rows) && rows.length<=100) {
        setBatch(readExams(rows,profile));
        event.preventDefault();
      }
    }
    element.addEventListener("radar-exams",receive);
    return ()=>element.removeEventListener("radar-exams",receive);
  },[ref,profile]);
  return batch;
}
