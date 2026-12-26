import { useRef } from "react";
import { ChevronDown, Files, LockKeyhole, ScanText } from "lucide-react";
import { examples } from "../fixtures/demo";

export function NoticeInput({count,expand,text,setText,example,busy,run,resume}:{
  count:number;expand:()=>void;text:string;setText:(s:string,example:number|null)=>void;example:number|null;
  busy:boolean;run:()=>void;resume:boolean
}) {
  const menu=useRef<HTMLDetailsElement>(null);
  return <section aria-label="Thông báo" className={count?"card compact":"card composer"}>
    <div className="row">
      {count ? <button className="plain" onClick={expand}><ChevronDown/>{count} tin đã dán · Sửa</button>
        : <h1><label htmlFor="notice">Dán thông báo</label></h1>}
      <details ref={menu} className="examples" onBlur={e=>{
        if(!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open=false;
      }} onKeyDown={e=>{if(e.key==="Escape"){e.currentTarget.open=false;e.currentTarget.querySelector("summary")?.focus();}}}>
        <summary className="line"><Files/>Ví dụ mẫu<ChevronDown/></summary>
        <div className="options">{examples.map((ex,i)=>
          <button key={i} className="plain" onClick={()=>{
            setText(ex.text,i);menu.current!.open=false;
            requestAnimationFrame(()=>document.getElementById("notice")?.focus());
          }}>{ex.title}</button>)}</div>
      </details>
    </div>
    {!count && <>
    <textarea id="notice" value={text} rows={3}
      placeholder="Đồ án 2, lớp 162345, Báo cáo tuần 3 trên LMS, hạn 17:00 ngày 06/01/2027"
      onChange={e=>setText(e.target.value,null)}/>
    <div className="row controls">
      <small className="line"><LockKeyhole/>{example!==null?"Dữ liệu mẫu · Kết quả soạn sẵn":"Mỗi dòng một tin. Bỏ thông tin riêng trước khi dán."}</small>
      <button id="analyze" className="primary" disabled={busy} onClick={run}><ScanText/>{busy?"Đang phân tích…":resume?"Xem lại":"Phân tích"}</button>
    </div>
    </>}
  </section>;
}
