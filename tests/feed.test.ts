import {examProfile} from "../fixtures/sohoa.ts";
import test from "node:test";
import assert from "node:assert/strict";
import { examples,initialCalendar } from "../fixtures/demo.ts";
import { buildFeed,readBatch,canApprove } from "../lib/feed.ts";
import { commitItem } from "../lib/match.ts";

const {profile,deadlines}=initialCalendar("162345");
const batch=(text:string)=>readBatch(text,null,profile!.term);
const extension=examples[1].text;
const chat=["Có ai nhặt được bút ở phòng học không?",extension,"Hạn nộp bài tập số 5 dời sang tối mai nhé."];
const task="Đồ án 2, lớp 162345, Bài tập số 5, hạn 09:30 ngày 19/02/2027";

test("Tách dòng, bảo toàn câu dẫn và phân biệt ngoài lề với hạn chưa rõ",()=>{
  const notices=batch(chat.join("\r\n \n"));
  const feed=buildFeed(notices,profile!,deadlines);
  assert.deepEqual(feed.proposals.map(p=>p.decision.kind),["update"]);
  assert.equal(feed.proposals[0].item.quote,chat[1]);
  assert.equal(feed.chatter[0].text,chat[0]);
  assert.equal(feed.warnings[0].text,chat[2]);
  const other=initialCalendar("162346");
  assert.equal(buildFeed(notices,other.profile!,other.deadlines).proposals[0].decision.kind,"excluded");
  assert.equal(buildFeed(batch("Nộp lúc 19h00\ntối mai nộp bài"),profile!,[]).warnings.length,2);
});
test("Cùng lớp, cùng việc, hai hạn khác nhau chặn cả hai bất kể thứ tự và bỏ qua",()=>{
  for (const a of [task,extension]) {
    const b=a.replace("09:30","10:30").replace("20:00","21:00");
    for(const pair of [[a,b],[b,a]]) {
      const {proposals}=buildFeed(batch(pair.join("\n")),profile!,deadlines,{edits:{},skipped:["line-0:0"]});
      assert.deepEqual(proposals.map(p=>p.decision.kind),["verify","verify"]);
      assert.equal(proposals[1].conflicts[0].notice.text,pair[0]);
      assert.ok(!proposals.some(canApprove));
    }
  }
});
test("Gộp trùng, giữ nguồn, không để lớp khác và lời nhắc hạn cũ chặn gia hạn",()=>{
  const notices=batch([extension,extension.toUpperCase(),deadlines[0].quote,examples[2].text.replace("162345","162346")].join("\n"));
  const {proposals}=buildFeed(notices,profile!,deadlines);
  assert.deepEqual(proposals.map(p=>p.decision.kind),["update","duplicate","excluded"]);
  assert.equal(proposals[0].evidence.length,2);
  const [p]=proposals;
  const next=commitItem(p.item,p.decision,deadlines);
  assert.equal(buildFeed(batch(extension),profile!,next).proposals[0].decision.kind,"duplicate");
});
test("Hai việc có nháp riêng, nguồn tin khác nơi nộp, mẫu đã sửa không dùng trích sẵn",()=>{
  const notices=batch([task,extension].join("\n"));
  const {proposals}=buildFeed(notices,profile!,deadlines,{edits:{"line-1:0":{place:"Teams"}},skipped:["line-0:0"]});
  assert.deepEqual(proposals.map(canApprove),[false,true]);
  assert.equal(proposals[1].item.source,"Văn bản tự nhập");
  assert.equal(proposals[1].item.place,"Teams");
  const sample=readBatch(examples[0].text,0,"2026.2");
  assert.equal(sample.length,1);
  assert.deepEqual(buildFeed(sample,profile!,[]).proposals.map(p=>p.decision.kind),["new","excluded","excluded"]);
  assert.ok(readBatch(examples[0].text+"!",0,"2026.2").every(n=>n.method==="Theo quy tắc" && !n.items.length));
});

test("Tin nhắc cùng hạn với tin gia hạn giữ đủ hai căn cứ, không phụ thuộc thứ tự",()=>{
  const reminder=extension.replace("gia hạn từ 17:00 ngày 06/01/2027 đến","hạn");
  for(const lines of [[extension,reminder],[reminder,extension]]) {
    const notices=batch(lines.join("\n"));
    const {proposals}=buildFeed(notices,profile!,deadlines);
    assert.equal(proposals.length,1);
    const [p]=proposals;
    assert.equal(p.decision.kind,"update");
    assert.equal(p.evidence.length,2);
    assert.equal(p.item.quote,extension);
  }
});

test("Tách nhãn tin khỏi học phần, giữ câu gốc và kiểm tra đúng lớp",()=>{
  const text="Tin thử Radar — Giải tích I, lớp 900002, Bài tập mẫu, hạn 20:00 ngày 10/01/2027";
  const student=examProfile;
  const parse=(line:string)=>readBatch(line,null,student.term);
  const feed=buildFeed(parse(text),student,[]);
  assert.equal(feed.warnings.length,0);
  const [p]=feed.proposals;
  assert.ok(canApprove(p));
  assert.equal(p.item.course,"Giải tích I");
  assert.equal(p.item.quote,text);
  assert.equal(p.item.due,"2027-01-10T20:00");
  assert.equal(buildFeed(parse(text.replace("900002","900003")),student,[]).proposals[0].decision.kind,"excluded");
  assert.equal(parse(text.replace("Tin thử Radar","Chỉ tổ 2"))[0].items.length,0);
  assert.equal(parse(text.replace("hạn ","hạn nộp "))[0].items[0].due,p.item.due);
});
