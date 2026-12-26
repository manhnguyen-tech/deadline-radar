import test from "node:test";
import assert from "node:assert/strict";
import {readBulletins,mergeBulletins} from "../lib/bulletins.ts";
import {buildFeed,canApprove} from "../lib/feed.ts";
import {initialCalendar} from "../fixtures/demo.ts";

const {profile,deadlines}=initialCalendar("162345");
const first={source:"Quản lý đào tạo",url:"https://e.hust.edu.vn/students/news/a",title:"Kế hoạch",text:"Mở lớp mới"};
const second={...first,source:"eHUST",url:"https://e.hust.edu.vn/students"};
const third={...first,source:"FAMI Số hóa",url:"https://fami.hust.edu.vn/sohoa"};
const read=(rows:unknown[])=>readBulletins(rows,profile!.term);

test("Ba nguồn web, nhập lặp, khác hoa thường và khoảng trắng vẫn còn một bài với ba liên kết",()=>{
  const a=read([first]);
  const result=mergeBulletins(a,read([first,second,{...third,text:" MỞ  LỚP MỚI "}]));
  assert.equal(result.length,1);
  assert.equal(result[0].id,a[0].id);
  assert.equal(result[0].references.length,3);
  assert.equal(buildFeed(result,profile!,deadlines).bulletins.length,1);
  const full={...first,text:"Toàn văn khác phần tóm tắt"};
  const changed={...first,excerpt:true,text:"Ngày 12/12/2026"};
  assert.equal(mergeBulletins(read([changed]),read([full])).length,2);
  assert.equal(mergeBulletins(read([{...first,excerpt:true}]),read([full]))[0].text,full.text);
  assert.equal(mergeBulletins(read([full]),read([{...first,excerpt:true}])).length,1);
});

test("Trùng tiêu đề, khác hạn, khác nơi nộp hoặc lớp vẫn đối chiếu riêng",()=>{
  const text="Đồ án 2, lớp 162345, Bài tập 4 trên LMS, hạn 16:00 ngày 03/02/2027";
  const notices=mergeBulletins([],read([{...first,text},{...second,text}]));
  const p=buildFeed(notices,profile!,deadlines).proposals;
  assert.equal(p.length,1);
  assert.ok(canApprove(p[0]));
  assert.match(p[0].item.source,/Quản lý đào tạo · eHUST/);
  for(const change of [text.replace("16:00","15:00"),text.replace("LMS","Teams")]) {
    const both=mergeBulletins(notices,read([{...third,text:change}]));
    assert.deepEqual(buildFeed(both,profile!,deadlines).proposals.map(p=>p.decision.kind),["verify","verify"]);
  }
  const other=mergeBulletins(notices,read([{...third,text:text.replace("162345","162346")}]));
  assert.deepEqual(buildFeed(other,profile!,deadlines).proposals.map(p=>p.decision.kind),["new","excluded"]);
});

test("Từ chối nguồn và liên kết sai, không tự điền mốc mơ hồ",()=>{
  assert.equal(read([{...first,url:"javascript:alert(1)"},{...second,url:"https://example.org/students"},
    {...third,source:"toString"},null,{...first,text:""}]).length,0);
  const emails=read([{source:"Outlook",text:"Hạn nộp tối mai",url:"https://example.org"}]);
  assert.equal(emails[0].references[0].url,undefined);
  assert.equal(buildFeed(emails,profile!,[]).warnings.length,1);
});

test("Thi LT đóng đầu ngày, chỉ khớp một lớp và bỏ đợt cũ",t=>{
  t.mock.timers.enable({apis:["Date"],now:Date.parse("2026-12-26")});
  const title="CĐ10 - Chủ đề mẫu";
  const row={...third,title,url:third.url+"/phong-hoc/kiem-tra/100",
    text:"MI1111E\nGiải tích I\n"+title+"\nTừ ngày 14/12/2026 đến trước ngày 11/01/2027"};
  const course={name:"Giải tích I",code:"MI1111E",section:"900002"};
  const parse=(courses=[course])=>readBulletins([row],"2026.1",courses)[0];
  assert.equal(parse().items[0].due,"2027-01-11T00:00");
  assert.equal(parse([course,course]).items.length,0);
  t.mock.timers.setTime(Date.parse("2027-01-11T00:00:00+07:00"));
  assert.equal(parse().items.length,0);
});
