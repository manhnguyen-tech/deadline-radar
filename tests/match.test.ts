import test from "node:test";
import assert from "node:assert/strict";
import {examples,initialCalendar} from "../fixtures/demo.ts";
import {extract} from "../lib/extract.ts";
import {decide,commitItem,visible} from "../lib/match.ts";
import {readCalendar} from "../lib/storage.ts";
import {validTime} from "../lib/validate.ts";

const calendar = initialCalendar("162345");
const profile = calendar.profile!;
const other = initialCalendar("162346").profile!;
const [fami,extend,conflict] = examples;
const item = extend.items[0];
const saved = calendar.deadlines;
const parse = (s:string)=>extract(s,null,profile.term);
const outside="Đồ án 2, lớp 162346, Bài tập số 5, hạn 09:30 ngày 19/02/2027";
test("FAMI lọc vai trò, thực tập và Đồ án 1",()=>{
  const result=extract(fami.text,0,profile.term);
  assert.deepEqual(result.items.map(i=>decide(i,fami.text,profile,saved).kind),["new","excluded","excluded"]);
  assert.equal(result.items[0].due,"2027-01-10T15:00");
  assert.equal(result.items[0].place,"eHUST");
  const first={...profile,courses:[{...profile.courses[0],name:"Đồ án 1"}]};
  assert.ok(result.items.every(i=>decide(i,fami.text,first,[]).kind==="excluded"));
  assert.equal(parse(fami.text).items.length,0);
  assert.equal(extract(fami.text+" sửa",0,profile.term).method,"Theo quy tắc");
});
test("Gia hạn đúng ID, không nhân bản hoặc đổi lớp khác",()=>{
  const match=decide(item,extend.text,profile,saved);
  assert.equal(match.kind,"update");
  const next=commitItem(item,match,saved);
  assert.equal(next.length,1);
  assert.equal(next[0].id,saved[0].id);
  assert.equal(next[0].due,"2027-01-08T20:00");
  assert.equal(saved[0].due,"2027-01-06T17:00");
  assert.equal(decide(item,extend.text,profile,next).kind,"duplicate");
  assert.equal(decide(item,extend.text,other,saved).kind,"excluded");
  assert.equal(visible(next,other).length,0);
  assert.equal(decide(conflict.items[0],conflict.text,profile,next).kind,"verify");
});
test("Không nhập nhằng phạm vi lớp và toàn học phần",()=>{
  const general=[{...saved[0],section:undefined}];
  const next=commitItem(item,decide(item,extend.text,profile,general),general);
  assert.equal(next.length,2);
  assert.equal(visible(next,profile)[0].due,item.due);
  assert.deepEqual(visible(next,other),general);
  assert.equal(visible(next,profile).length,1);
});
test("Thiếu căn cứ, lớp, nhiệm vụ gần giống hoặc sai hạn cũ",()=>{
  for (const patch of [{quote:"không có"},{group:"1"},{previous:"2027-01-05T17:00"},{due:"2027-01-04T17:00"},{task:"Nộp báo cáo tuần 3"}]) {
    const result=decide({...item,...patch},extend.text,profile,saved);
    assert.equal(result.kind,"verify");
    assert.equal(commitItem(item,result,saved),saved);
  }
  for (const patch of [{term:"2025.2"},{cohort:"K67"},{faculty:"Khác"}]) {
    assert.equal(decide({...item,...patch},extend.text,profile,saved).kind,"excluded");
  }
  assert.equal(decide(item,extend.text,profile,[...saved,...saved]).kind,"verify");
  assert.equal(decide({...item,task:" Báo CÁO  tuần 3 "},extend.text,profile,saved).kind,"update");
});
test("Tin mới, mã lớp và ngày thay đổi, hai việc cùng ngày",()=>{
  const {method,items:[candidate]}=parse(outside);
  assert.equal(method,"Theo quy tắc");
  assert.equal(candidate.due,"2027-02-19T09:30");
  assert.equal(decide(candidate,outside,profile,saved).kind,"excluded");
  assert.equal(decide(candidate,outside,other,[]).kind,"new");
  const second="Đồ án 2, lớp 162345, Báo cáo tuần 4 trên LMS, hạn 17:00 ngày 06/01/2027";
  assert.equal(decide(parse(second).items[0],second,profile,saved).kind,"new");
  assert.equal(parse(extend.text).items[0].place,"LMS");
  assert.equal(decide(parse(extend.text).items[0],extend.text,profile,saved).kind,"update");
});
test("Ngày không tồn tại, mốc tương đối, phỏng đoán và đầu vào ngoài phạm vi",()=>{
  for(const s of ["", "thứ Sáu tới", "nghe nói "+outside, outside.replace("19/02","31/02"),
      outside.replace("09:30","24:00"),outside.replace("Bài tập","Giảng viên duyệt"),outside+"\n"+outside,
      outside.replace("Bài tập","nhóm 3 Bài tập"),outside.replace("09:30 ","")])
    assert.equal(parse(s).items.length,0,s);
  assert.ok(validTime("2028-02-29T00:00"));
  assert.ok(!validTime("2027-02-29T12:00"));
});
test("Không dùng lịch sai cấu trúc hoặc phiên bản",()=>{
  assert.deepEqual(readCalendar(JSON.stringify(calendar),calendar),calendar);
  for(const value of ["{","null",JSON.stringify({...calendar,version:2}),JSON.stringify({...calendar,deadlines:[{}]})])
    assert.throws(()=>readCalendar(value,calendar));
});
