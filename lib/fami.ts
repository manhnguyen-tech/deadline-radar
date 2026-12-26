import { normalize, type Profile } from "./domain.ts";
import { parseTime } from "./extract.ts";
import type { Notice } from "./feed.ts";

export const examUrl="https://fami.hust.edu.vn/sohoa/lich-thi";

function startTime(date:string,slot:string) {
  const start=/^Kíp\s+\d+\s*\((\d{1,2}[:h]\d{2})\)$/iu.exec(slot)
    ?? /^(\d{1,2}[:h]\d{2})(?:\s*[-–]\s*\d{1,2}[:h]\d{2})?$/.exec(slot);
  return start && parseTime(start[1]+" ngày "+date);
}

// The portal's exam group is not the section in the student's course profile.
export function readExams(rows:unknown[],profile:Profile,now=Date.now()) {
  const notices:Notice[]=[];
  let invalid=0, past=0, unmatched=0;
  for(const row of rows.slice(0,100)) {
    if(!Array.isArray(row) || ![7,8].includes(row.length) ||
       !row.every((value,i)=>typeof value==="string" && (i===4 || value.trim()) && value.length<=120)) {
      invalid++;continue;
    }
    const [semester,examClass,courseCode,name,round,date,slot,place=""]=row.map(value=>value.trim());
    const term=/^(20\d{2})([123])$/.exec(semester);
    const due=startTime(date,slot);
    if(!term || !due || !/^[\w-]+$/.test(examClass) || !/^[\w-]+$/.test(courseCode) ||
      (round && !/^(Giữa|Cuối) k[ỳì]$/iu.test(round))) {
      invalid++;continue;
    }
    if(Date.parse(due+":00+07:00")<=now) {past++;continue;}
    const exact=profile.courses.filter(c=>normalize(c.code)===normalize(courseCode));
    const byName=profile.courses.filter(c=>normalize(c.name)===normalize(name));
    const course=exact.length===1 ? exact[0] :
      !exact.length && byName.length===1 && !byName[0].code ? byName[0] : undefined;
    if(profile.term!==term[1]+"."+term[2] || !course) {unmatched++;continue;}
    const text=row.filter(Boolean).join(" · ");
    if(notices.some(notice=>notice.text===text)) continue;
    notices.push({
      id:"fami:"+text,text,url:examUrl,method:"FAMI · Theo quy tắc",
      items:[{term:profile.term,course:course.name,section:course.section,courseCode,examClass,
        role:"Sinh viên",task:round?"Thi "+normalize(round):"Lịch thi",due,quote:text,place,source:"FAMI Số hóa"}]
    });
  }
  const status=[notices.length+" lịch thi phù hợp",past && past+" đã qua",
    unmatched && unmatched+" không khớp kỳ hoặc học phần",invalid && invalid+" dòng cần kiểm tra trên FAMI"]
    .filter(Boolean).join(" · ");
  return {notices,status};
}
