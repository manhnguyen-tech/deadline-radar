import { useLayoutEffect,useRef } from "react";
import { CalendarDays, GraduationCap, ListChecks, X } from "lucide-react";

export function Sheet({title,close,children,side=false,calendar=false}:{
  title:string; close:()=>void; children:React.ReactNode; side?:boolean; calendar?:boolean
}) {
  const ref=useRef<HTMLDialogElement>(null);
  useLayoutEffect(()=>{
    const el=ref.current!;
    const opener=document.activeElement===document.body
      ? document.getElementById(side?"analyze":"profile") : document.activeElement;
    el.showModal();
    el.focus();
    return ()=>{
      el.close();
      if(opener instanceof HTMLElement && opener.isConnected) opener.focus({preventScroll:true});
      if(side && document.activeElement===document.body) document.getElementById("feed-title")?.focus({preventScroll:true});
    };
  },[side]);
  return <dialog ref={ref} className={side?"side":""} aria-labelledby="sheet-title"
    onCancel={e=>{e.preventDefault();close();}}>
    <div className="row sheetHead">
      <h2 className="line" id="sheet-title">{side?<ListChecks/>:calendar?<CalendarDays/>:<GraduationCap/>}{title}</h2>
      <button className="plain square" aria-label="Đóng" title="Đóng" onClick={close}><X/></button>
    </div>
    {children}
  </dialog>;
}
