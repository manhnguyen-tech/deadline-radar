import test from "node:test";
import assert from "node:assert/strict";
import { initialCalendar } from "../fixtures/demo.ts";
import { readFami, acceptsFami } from "../lib/fami.ts";
import { buildFeed } from "../lib/feed.ts";

// Deliberately different from the sample, including the student deadline.
const input={
  title:"[2026.2] Triển khai công tác đăng ký nguyện vọng thử nghiệm",
  published:"22/12/2026",
  text:[
    "Đăng ký trong học kỳ 2026.2",
    "Việc đăng ký nguyện vọng được thực hiện trên hệ thống QLĐT (eHUST).",
    "Học phần đồ án 1 không thực hiện đăng ký nguyện vọng GVHD.",
    "Đối với học phần Đồ án 2 và Đồ án tốt nghiệp (cử nhân hoặc nghiên cứu)",
    "Sinh viên đăng ký nguyện vọng GVHD từ 22/12/2026 - 12h45 ngày 11/01/2027",
    "Giảng viên duyệt từ 22/12/2026 - 15h00 ngày 13/01/2027.",
    "Đối với học phần Thực tập kỹ thuật:",
    "Sinh viên đăng ký nguyện vọng thực tập từ 22/12/2026 - 15h00 ngày 26/03/2027",
  ].join("\n")
};
test("Đọc ngày trong bài, không ghép ngày mẫu hoặc mốc của giảng viên",()=>{
  const article=readFami(input);
  const profile=initialCalendar("162345").profile!;
  assert.ok(acceptsFami({...profile,faculty:"Khoa Toán–Tin"}));
  assert.ok(!acceptsFami({...profile,faculty:"Điện tử"}));
  assert.ok(!acceptsFami({...profile,term:"2025.1"}));
  const {proposals}=buildFeed([article],profile,[]);
  assert.deepEqual(proposals.map(p=>p.decision.kind),["new","excluded","excluded"]);
  assert.equal(proposals[0].item.due,"2027-01-11T12:45");
  assert.equal(proposals[0].item.place,"eHUST");
  assert.ok(input.text.includes(proposals[0].item.quote));
  for(const s of ["eHUST","Giảng viên duyệt","GVHD từ","Đồ án 2","11/01/2027"])
    assert.throws(()=>readFami({...input,text:input.text.replace(s,"?")}));
  for(const bad of [null,{},[],{...input,published:"31/02/2026"}]) assert.throws(()=>readFami(bad));
});
