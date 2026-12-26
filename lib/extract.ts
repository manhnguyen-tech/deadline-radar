import { examples } from "../fixtures/demo.ts";
import type { Candidate } from "./domain.ts";
import { validTime } from "./validate.ts";

export type Result = { method:string; items:Candidate[]; warning?:string };
const method = "Theo quy tắc";
const format = "Nhập một việc theo dạng “Đồ án 2, lớp 162345, Báo cáo tuần 3, hạn 17:00 ngày 06/01/2027”.";

export function parseTime(value:string) {
  const match = /^(\d{1,2})[:h](\d{2}) ngày (\d{1,2})\/(\d{1,2})\/(20\d{2})$/iu.exec(value);
  if (!match) return;
  const [,hour,minute,day,month,year] = match;
  const time=year+"-"+month.padStart(2,"0")+"-"+day.padStart(2,"0")+"T"+hour.padStart(2,"0")+":"+minute;
  return validTime(time) ? time : undefined;
}

export function extract(text:string, example:number | null, term:string):Result {
  const chosen = example === null ? undefined : examples[example];
  if (chosen && text === chosen.text) return {method:"Dữ liệu mẫu",items:chosen.items};
  const warn = (warning:string):Result=>({method,items:[],warning});
  const quote = text.trim();
  if (!/hạn|\d{1,2}\/\d{1,2}|deadline|thứ |ngày mai|nộp|đăng ký|\d{1,2}[:h]\d{2}|tối mai|dời lịch|\b(?:han nop|nop bai|gia han|dang ky|dl)\b/iu.test(quote.normalize("NFC"))) return {method,items:[]};
  if (quote.length>500 || /[\r\n?@]|nghe nói|có thể|chắc là|hình như|dự kiến|tin đồn|chưa|không|nhóm|khóa |học kỳ|giảng viên|doanh nghiệp|\b(GV|GVHD|DN|K\d+)\b/iu.test(quote.normalize("NFC")))
    return warn("Cần kiểm tra lại đối tượng và hạn với lớp. "+format);
  const parts=quote.normalize("NFC").replace(/\.$/,"").split(",").map(s=>s.trim().replace(/\s+/g," "));
  const [heading,scope,work,limit]=parts;
  // Only strip known labels. An arbitrary prefix could restrict the audience.
  const course=heading.replace(/^(?:tin thử radar|thông báo|nhắc hạn|deadline)\s*[:–—-]\s*/iu,"");
  if(parts.length!==4 || !course || !work || !limit) return warn(format);
  const section=/^(?:chỉ )?lớp (\d{4,10})$/iu.exec(scope)?.[1];
  const [,task,place=""]= /^(.*?)(?: trên (LMS|eHUST|Teams|Outlook|Zalo))?$/iu.exec(work)!;
  if (!section || !/^[\p{L}\d ()+-]{1,90}$/u.test(course) || !/^[\p{L}\d ()+-]{1,100}$/u.test(task)
    || /lớp |khoa |hạn |trên |duyệt|gia hạn|hủy|hoãn|đồn|có lẽ|chắc|riêng |ngoại trừ|thầy |cô |trợ giảng|giáo viên|phòng đào tạo|chấm bài|chấm điểm|đăng điểm|công bố điểm/iu.test(task))
    return warn(format);
  const change=/^gia hạn từ (.+?) (?:đến|tới) (.+)$/iu.exec(limit);
  const previous=change ? parseTime(change[1]) : undefined;
  const due=parseTime(change?.[2] ?? /^hạn (?:nộp )?(.+)$/iu.exec(limit)?.[1] ?? "");
  if (!due || (change && !previous)) return warn("Ngày hoặc giờ không hợp lệ. "+format);
  return {method,items:[{
    course,section,task,term,place,previous,due,quote,role:"Sinh viên",source:"Văn bản tự nhập"
  }]};
}
