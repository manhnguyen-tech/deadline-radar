import test from "node:test";
import assert from "node:assert/strict";
import { examProfile as profile, examRows as rows } from "../fixtures/sohoa.ts";
import { readExams } from "../lib/fami.ts";
import { buildFeed } from "../lib/feed.ts";
import { commitItem,visible } from "../lib/match.ts";

const now=Date.parse("2026-12-26T09:00:00+07:00");
const [algebra]=rows;
const [course]=profile.courses;
test("FAMI chỉ lấy lịch tương lai theo giờ Hà Nội và tách lớp học khỏi lớp thi",()=>{
  const {notices,status}=readExams(rows,profile,now);
  assert.match(status,/2 đã qua/);
  const {proposals}=buildFeed(notices,profile,[]);
  assert.deepEqual(proposals.map(p=>p.item.due),["2027-01-21T09:30","2027-01-16T09:30"]);
  const {item,decision}=proposals[0];
  assert.equal(item.section,course.section);
  assert.equal(item.examClass,algebra[1]);
  assert.equal(item.place,"D9-401");
  const saved=commitItem(item,decision,[]);
  assert.equal(saved.length,1);
  assert.equal(buildFeed(notices,profile,saved).proposals[0].decision.kind,"duplicate");
  assert.equal(visible(saved,{...profile,courses:[{...course,code:"OTHER"}]}).length,0);
  assert.equal(readExams(rows,profile,Date.parse("2027-01-16T02:30:00Z")).notices.length,1);
  assert.equal(readExams(rows,profile,Date.parse("2026-11-01")).notices[2].items[0].due,"2026-11-08T08:10");
});
test("Không đoán kỳ, mã sai hoặc tên trùng, ưu tiên mã kể cả khi tên viết tắt",()=>{
  const noCode={...course,code:""};
  for(const courses of [[{...course,code:"OTHER"}],[noCode,{...noCode,section:"900003"}],[course,course]]) {
    assert.equal(readExams([algebra],{...profile,courses},now).notices.length,0);
  }
  for(const c of [noCode,{...course,name:"ĐS"}]) {
    assert.equal(readExams([algebra],{...profile,courses:[c]},now).notices.length,1);
  }
  assert.equal(readExams(rows,{...profile,term:"2026.2"},now).notices.length,0);
});
test("Chặn lịch thiếu giờ, sai ngày hoặc hai lớp thi khác nhau cho cùng một việc",()=>{
  const bad=[{},null,[],algebra.slice(1),algebra.with(5,"32/01/2027"),algebra.with(6,"Kíp 2"),algebra.with(6,"29h30")];
  assert.equal(readExams(bad,profile,now).notices.length,0);
  const {notices}=readExams([algebra,algebra.with(1,"800099")],profile,now);
  assert.deepEqual(buildFeed(notices,profile,[]).proposals.map(p=>p.decision.kind),["verify","verify"]);
});
test("Đợt trống, có phòng thi, nhập lại đủ đợt không tạo bản sao",()=>{
  const row=algebra.with(4,"");
  const {notices}=readExams([row],profile,now);
  const [p]=buildFeed(notices,profile,[]).proposals;
  assert.equal(p.item.task,"Lịch thi");
  assert.equal(p.item.place,"D9-401");
  const saved=commitItem(p.item,p.decision,[]);
  for(const [place,kind] of [["D9-401","duplicate"],["D9-402","verify"]]){
    const next=readExams([algebra.with(7,place)],profile,now);
    assert.equal(buildFeed(next.notices,profile,saved).proposals[0].decision.kind,kind);
  }
});
