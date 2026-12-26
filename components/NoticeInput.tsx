import { useRef, useState } from "react";
import { ChevronDown, ClipboardPaste, FlaskConical, LockKeyhole, Pencil, ScanText } from "lucide-react";
import { examples } from "../fixtures/demo";

export function NoticeInput({count,expand,text,setText,example,busy,run,resume}:{
  count:number;expand:()=>void;text:string;setText:(s:string,example:number|null)=>void;example:number|null;
  busy:boolean;run:(ai:boolean)=>void;resume:boolean
}) {
  const [ai,setAI]=useState(false);
  const single=example===null && !!text.trim() && !/[\r\n]/.test(text.trim()) && text.trim().length<=500;
  const menu=useRef<HTMLDetailsElement>(null);
  return <section aria-label="Thông báo" className={count?"card compact":"card composer"}>
    <div className="row">
      {count ? <button className="plain" aria-label={count+" tin đã dán · Sửa"} onClick={()=>{
        expand();
        requestAnimationFrame(()=>document.getElementById("notice")?.focus());
      }}><Pencil/>{count} tin đã dán</button>
        : <h2 className="line"><ClipboardPaste/><label htmlFor="notice">Dán thông báo</label></h2>}
      <details ref={menu} className="examples" onBlur={e=>{
        if(!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open=false;
      }} onKeyDown={e=>{if(e.key==="Escape"){e.currentTarget.open=false;e.currentTarget.querySelector("summary")?.focus();}}}>
        <summary>Ví dụ mẫu<ChevronDown/></summary>
        <div className="options">{examples.map((ex,i)=>
          <button key={i} className="plain" onClick={()=>{
            setText(ex.text,i);menu.current!.open=false;
            requestAnimationFrame(()=>document.getElementById("notice")?.focus());
          }}>{ex.title}</button>)}</div>
      </details>
    </div>
    {!count && <>
    <textarea id="notice" value={text} rows={4} aria-describedby="notice-hint"
      placeholder="Đồ án 2, lớp 162345, Bài 1, hạn 17:00 ngày 06/01/2027"
      onChange={e=>{setAI(false);setText(e.target.value,null);}}/>
    {single && !resume && <label className="line"><input type="checkbox" checked={ai} disabled={busy}
      onChange={e=>setAI(e.target.checked)}/>Gửi tin đã ẩn thông tin riêng cho Gemini AI</label>}
    <div className="row controls">
      <small className="line" id="notice-hint">{example!==null?<><FlaskConical/>Dữ liệu mẫu · Kết quả soạn sẵn</>:<><LockKeyhole/>Mỗi dòng một tin · Ẩn thông tin riêng</>}</small>
      <button id="analyze" className="primary" disabled={busy} onClick={()=>run(single && ai)}><ScanText/>{busy?"Đang phân tích…":resume?"Xem lại":"Phân tích"}</button>
    </div>
    </>}
  </section>;
}
