import { ArrowRight, Check, ChevronRight, Pencil, Quote } from "lucide-react";
import { classLabel, displayTime } from "../lib/domain";
import { canApprove, type Draft, type Feed, type Proposal } from "../lib/feed";
import { Sources } from "./Sources";
import { Sheet } from "./Sheet";

const titles = {new:"Hạn mới",update:"Gia hạn",duplicate:"Đã có trong lịch",verify:"Cần xác minh",excluded:"Không áp dụng"};

export function ReviewPanel({proposal,feed,close,skip,approve,edit,error}:{
  proposal?:Proposal;feed:Feed;close:()=>void;skip:()=>void;
  approve:()=>void;edit:(part:Draft)=>void;error:string
}) {
  const excluded = feed.proposals.filter(p=>p.decision.kind==="excluded" &&
    p.id!==proposal?.id && p.evidence[0].notice===proposal?.evidence[0].notice);
  const warning=feed.warnings[0];
  return <Sheet title="Kiểm tra đề xuất" side close={close}>
    {!proposal ? <>
      <span className="badge">{warning?.method ?? "Theo quy tắc"}</span>
      <h3>{warning?"Cần xác minh":"Không tìm thấy hạn"}</h3>
      <p>{warning?.warning || "Thử lại với tên học phần, mã lớp, công việc và hạn cụ thể."}</p>
    </> : <ProposalBody proposal={proposal} edit={edit}/>}
    {excluded.length>0 && <details className="excluded">
      <summary className="line"><ChevronRight/>{excluded.length} mốc bị loại</summary>
      {excluded.map(({item,decision,id})=><div key={id}>
        <strong>{displayTime(item.due)} · {item.task}</strong>
        <p>{decision.reason}</p></div>)}
    </details>}
    {error && <p role="alert">{error}</p>}
    <div className="row actions">
      {proposal && !proposal.skipped && proposal.decision.kind!=="excluded" ? <>
        <button onClick={skip}>Bỏ qua</button>
        {canApprove(proposal) && <button className="primary" onClick={approve}><Check/>
          {proposal.decision.kind==="new"?"Lưu hạn":"Cập nhật hạn"}</button>}
      </> : <button onClick={close}>Quay lại</button>}
    </div>
  </Sheet>;
}

function ProposalBody({proposal,edit}:{proposal:Proposal;edit:(part:Draft)=>void}) {
  const {item,decision,evidence,conflicts,edited,skipped} = proposal;
  const {kind,current,reason} = decision;
  return <>
    <div className="row decision">
      <span className="badge">{skipped?"Đã bỏ qua":titles[kind]}</span>
      <small>{evidence[0].notice.method}</small>
    </div>
    <h3 className="reviewTask">{item.task}</h3>
    <p>{item.course} · {classLabel(item)} · {item.place || current?.place || "Chưa rõ nơi thực hiện"}</p>
    {item.task.startsWith("Thi LT · ") && <p>FAMI đóng đợt thi ngay đầu ngày ghi dưới đây. Kiểm tra đúng kỳ và lớp trước khi lưu.</p>}
    {kind!=="duplicate" && <p className="reason">{reason}</p>}
    <div className="compare">
      {current && <div><small>Hạn đã lưu</small><strong>{displayTime(current.due)}</strong></div>}
      {current && kind!=="duplicate" && <ArrowRight/>}
      {kind!=="duplicate" && <div className="proposed"><small>{item.examClass?"Giờ thi":kind==="update"?"Hạn mới":"Hạn đề xuất"}</small>
        <strong className="accent">{item.due?displayTime(item.due):"Thiếu hạn"}</strong></div>}
    </div>
    {current && kind==="verify" && <blockquote><strong>Lịch hiện tại · {current.source}</strong><p>{current.quote}</p></blockquote>}
    {[...evidence,...conflicts].map(({notice,original},i)=><blockquote key={i}>
      <strong className="line"><Quote/>{i<evidence.length?"Câu gốc":"Tin mâu thuẫn"} · {notice.references?<Sources notice={notice}/>:notice.url?
        <a href={notice.url} target="_blank" rel="noreferrer">{original.source}{notice.published?" · "+notice.published:""}</a>:original.source}</strong>
      {notice.title && <small>{notice.title}</small>}<p>{original.quote}</p>
    </blockquote>)}
    {!skipped && (edited || canApprove(proposal)) && <details className="edit">
      <summary className="line"><Pencil/>Sửa đề xuất<ChevronRight/></summary>
      <label>Hạn theo giờ Hà Nội<input type="datetime-local" value={item.due} onChange={e=>edit({due:e.target.value})}/></label>
      <label>Nơi thực hiện<input value={item.place} maxLength={80} onChange={e=>edit({place:e.target.value})}/></label>
    </details>}
  </>;
}
