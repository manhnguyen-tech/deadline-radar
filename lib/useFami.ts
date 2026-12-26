import { useEffect,useState } from "react";
import { readFami } from "./fami";
import type { Notice } from "./feed";

export function useFami(enabled:boolean) {
  const [attempt,retry]=useState(0);
  const [result,setResult]=useState<Notice|null>();
  useEffect(()=>{
    if (!enabled) return;
    const controller=new AbortController();
    const signal=AbortSignal.any([controller.signal,AbortSignal.timeout(8000)]);
    async function load() {
      setResult(undefined);
      try {
        const response=await fetch("/api/fami",{signal,cache:"no-store"});
        if (!response.ok) throw new Error("FAMI");
        const article=readFami(await response.json());
        if (!controller.signal.aborted) setResult(article);
      } catch {
        if (!controller.signal.aborted) setResult(null);
      }
    }
    load();
    return ()=>controller.abort();
  },[enabled,attempt]);
  return {article:enabled?result:undefined,retry:()=>retry(n=>n+1)};
}
