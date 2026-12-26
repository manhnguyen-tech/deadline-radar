import { Check, ChevronRight, Quote } from "lucide-react";
import { displayTime, type Candidate } from "../lib/domain";
import type { Result } from "../lib/extract";
import type { Decision } from "../lib/match";
import { famiUrl } from "../fixtures/demo";
import { Sheet } from "./Sheet";

export type Review = Result & { skipped: number[]; edited:number[] };
export type Proposal = { item:Candidate; index:number; decision:Decision };
const titles = {new:"Hạn mới",update:"Gia hạn",duplicate:"Đã có trong lịch",verify:"Cần xác minh",excluded:"Không áp dụng"};

export function ReviewPanel({review,proposals,close,skip,approve,edit,error}:{
  review:Review;proposals:Proposal[];close:()=>void;skip:(i:number)=>void;
  approve:(p:Proposal)=>void;edit:(i:number,part:Partial<Candidate>)=>void;error:string
}) {
  const excluded = proposals.filter(p=>p.decision.kind==="excluded");
  const active = proposals.filter(p=>p.decision.kind!=="excluded");
  const proposal = active[0];
  const empty = review.warning ? "Cần xác minh" : excluded.length ? "Không áp dụng cho lớp của bạn" : "Không tìm thấy hạn";
  return <Sheet title="Kiểm tra đề xuất" side close={close}>
    <div className="row"><span className="badge">{review.method}</span>
      {active.length>1 && <small>Còn {active.length} đề xuất</small>}
    </div>
    {!proposal && <><h3>{empty}</h3><p>{review.warning || (excluded.length ? "Lịch của bạn vẫn giữ nguyên." : "Thử lại với tên học phần, mã lớp, công việc và hạn cụ thể.")}</p></>}
    {proposal && <ProposalBody key={proposal.index} proposal={proposal} edit={edit} edited={review.edited.includes(proposal.index)}/>}
    {excluded.length>0 && <details className="excluded" open={!proposal}>
      <summary className="line"><ChevronRight/>{excluded.length} mốc bị loại</summary>
      {excluded.map(({item,decision,index})=><div key={index}>
        <strong>{displayTime(item.due)} · {item.task}</strong>
        <p>{decision.reason}</p></div>)}
    </details>}
    {error && <p role="alert">{error}</p>}
    <div className="row actions">
      {proposal ? <>
        <button onClick={()=>skip(proposal.index)}>Bỏ qua</button>
        {["new","update"].includes(proposal.decision.kind) &&
          <button className="primary" onClick={()=>approve(proposal)}><Check/>
            {proposal.decision.kind==="new"?"Lưu hạn":"Cập nhật hạn"}</button>}
      </> : <button onClick={close}>Quay lại</button>}
    </div>
  </Sheet>;
}

function ProposalBody({proposal,edit,edited}:{proposal:Proposal;edit:(i:number,part:Partial<Candidate>)=>void;edited:boolean}) {
  const {item,decision,index} = proposal;
  const {kind,current,reason} = decision;
  return <>
    <h3 className="accent">{titles[kind]}</h3>
    <h2>{item.task}</h2>
    <p>{item.course} · {item.section ? "Lớp "+item.section : "Toàn học phần"} · {item.place || "Chưa rõ nơi thực hiện"}</p>
    <p className="reason">{reason}</p>
    <div className="compare">
      {current && <div><small>Hạn đã lưu</small><strong>{displayTime(current.due)}</strong></div>}
      <div><small>{kind==="update"?"Hạn mới":"Hạn đề xuất"}</small>
        <strong className="accent">{item.due?displayTime(item.due):"Thiếu hạn"}</strong></div>
    </div>
    {current && kind==="verify" && <blockquote><strong>Lịch hiện tại · {current.source}</strong><p>{current.quote}</p></blockquote>}
    <blockquote><strong className="line"><Quote/>Câu gốc · {item.source==="FAMI"?
      <a href={famiUrl} target="_blank" rel="noreferrer">FAMI (rút gọn)</a>:item.source}</strong><p>{item.quote}</p></blockquote>
    {(edited || kind==="new" || kind==="update") && <details className="edit">
      <summary className="line"><ChevronRight/>Sửa đề xuất</summary>
      <label>Hạn theo giờ Hà Nội<input type="datetime-local" value={item.due} onChange={e=>edit(index,{due:e.target.value})}/></label>
      <label>Nơi thực hiện<input value={item.place} maxLength={80} onChange={e=>edit(index,{place:e.target.value})}/></label>
    </details>}
  </>;
}
