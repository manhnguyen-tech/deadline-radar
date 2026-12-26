import { famiUrl } from "../fixtures/demo.ts";
import { faculty,normalize,type Candidate,type Profile } from "./domain.ts";
import { parseTime } from "./extract.ts";
import { facultyName } from "./match.ts";
import type { Notice } from "./feed.ts";

const term="2026.2";
export function acceptsFami(p:Profile) {
  return p.term===term && facultyName(p.faculty)===facultyName(faculty) &&
    p.courses.some(c=>["đồ án 2","thực tập kỹ thuật"].includes(normalize(c.name)));
}

// shortcut: only this article and its verified outline. Fail closed on layout changes.
export function readFami(data:unknown):Notice {
  const {title,published,text}=data as Record<string,unknown>;
  if (typeof title!=="string" || !title.startsWith("[2026.2] Triển khai công tác đăng ký nguyện vọng") ||
      typeof published!=="string" || !parseTime("00:00 ngày "+published) ||
      typeof text!=="string" || !text.includes("học kỳ 2026.2") ||
      !text.includes("Việc đăng ký nguyện vọng được thực hiện trên hệ thống QLĐT (eHUST).") ||
      !text.includes("Học phần đồ án 1 không thực hiện đăng ký nguyện vọng GVHD."))
    throw new Error("Không xác minh được thông báo.");
  const lines=text.split("\n");
  const start=lines.indexOf("Đối với học phần Đồ án 2 và Đồ án tốt nghiệp (cử nhân hoặc nghiên cứu)");
  if (start<0 || lines[start+3]!=="Đối với học phần Thực tập kỹ thuật:" ||
      lines.filter(s=>/\d{1,2}h\d{2} ngày/.test(s)).length!==3)
    throw new Error("Phạm vi đã thay đổi.");
  function deadline(offset:number,pattern:RegExp,course:string,role:Candidate["role"],task:string):Candidate {
    const quote=lines[start+offset];
    const match=pattern.exec(quote);
    const due=match && parseTime(match[2]);
    const from=match && parseTime("00:00 ngày "+match[1]);
    if (!due || !from || due<=from) throw new Error("Không xác minh được hạn.");
    return {term,faculty,course,role,task,quote,due,source:"FAMI",place:"eHUST"};
  }
  const items=[
    deadline(1,/^Sinh viên đăng ký nguyện vọng GVHD từ (\d\d\/\d\d\/\d{4}) - (.+?)\.?$/,"Đồ án 2","Sinh viên","Đăng ký nguyện vọng giảng viên hướng dẫn"),
    deadline(2,/^Giảng viên duyệt từ (\d\d\/\d\d\/\d{4}) - (.+?)\.?$/,"Đồ án 2","Giảng viên","Duyệt nguyện vọng"),
    deadline(4,/^Sinh viên đăng ký nguyện vọng thực tập từ (\d\d\/\d\d\/\d{4}) - (.+?)\.?$/,"Thực tập kỹ thuật","Sinh viên","Đăng ký nguyện vọng thực tập")
  ];
  return {id:"fami",method:"Theo quy tắc",text,title,published,url:famiUrl,items};
}
