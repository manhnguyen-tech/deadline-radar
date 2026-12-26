import { normalize, type Profile, type Scope, type Candidate, type Deadline } from "./domain.ts";
import { validTime } from "./validate.ts";

export const facultyName=(s:string)=>normalize(s).replace(/^khoa /,"").replace(/\s*[-–]\s*/g,"-");

function exclusion(item: Scope, p: Profile) {
  if (item.term !== p.term) return "Khác học kỳ";
  if (item.faculty && facultyName(item.faculty) !== facultyName(p.faculty)) return "Khác khoa";
  if (item.cohort && normalize(item.cohort) !== normalize(p.cohort)) return "Khác khóa";
  const courses = p.courses.filter(c => normalize(c.name) === normalize(item.course) &&
    (!item.courseCode || !c.code || normalize(c.code)===normalize(item.courseCode)));
  if (!courses.length) return item.course + " không thuộc hồ sơ";
  if (item.section && !courses.some(c => c.section === item.section)) return "Chỉ dành cho lớp " + item.section;
  return "";
}

export function visible(items: Deadline[], profile: Profile) {
  const applicable=items.filter(d => !exclusion(d,profile));
  // A class exception shadows the general date only for that class.
  return applicable.filter(d => d.section || profile.courses.some(c =>
    normalize(c.name)===normalize(d.course) && !applicable.some(other=>
      other.section===c.section && normalize(other.task)===normalize(d.task)
      && normalize(other.course)===normalize(d.course))))
    .sort((a,b) => a.due.localeCompare(b.due));
}

export type Decision = {
  kind: "new" | "update" | "excluded" | "duplicate" | "verify";
  reason: string;
  current?: Deadline;
};

function related(a:string,b:string) {
  const clean = (s:string) => normalize(s).replace(/^nộp /,"").replace(/[^\p{L}\d]/gu,"");
  const x = clean(a), y = clean(b);
  if (x.match(/\d+/g)?.join() !== y.match(/\d+/g)?.join()) return false;
  return x.includes(y) || y.includes(x);
}

export function decide(item: Candidate, text:string, profile:Profile, saved: Deadline[]): Decision {
  const verify = (reason:string,current?:Deadline):Decision => ({kind:"verify",reason,current});
  if (!item.quote.trim() || !text.includes(item.quote)) return verify("Không tìm thấy câu dẫn trong thông báo.");
  if (item.role === "Chưa rõ" || item.group) return verify("Chưa đủ thông tin về người hoặc nhóm áp dụng.");
  if (item.role !== "Sinh viên") return {kind:"excluded", reason:"Hạn dành cho " + item.role.toLowerCase()};
  const reason = exclusion(item,profile);
  if (reason) return {kind:"excluded",reason};
  if (!item.task.trim() || !validTime(item.due) || (item.previous && !validTime(item.previous)))
    return verify("Kiểm tra lại tên việc, ngày và giờ.");
  const candidates = saved.filter(d => !exclusion(d,profile) && normalize(d.course) === normalize(item.course)
    && (d.section === item.section || !d.section));
  const exact = candidates.filter(d => (item.examClass && d.examClass===item.examClass) ||
    (normalize(d.task)===normalize(item.task) && !(item.examClass && item.task==="Lịch thi")));
  const same = exact.filter(d => d.section === item.section);
  const matches = same.length ? same : exact;
  if (matches.length > 1) return verify("Có nhiều việc cùng tên. Hãy xác minh với lớp.");
  const current = matches[0];
  if (!current) {
    const similar = candidates.find(d => !item.examClass && related(d.task,item.task));
    if (similar) return verify("Tên gần giống một việc đã lưu. Kiểm tra lại tên việc.",similar);
    if (item.previous) return verify("Chưa có hạn cũ để đối chiếu gia hạn.");
    if(item.examClass) return {kind:"new",reason:"Khớp học kỳ và học phần. Kiểm tra lớp thi và giờ bắt đầu."};
    return {kind:"new",reason:item.section ? "Đúng học phần và mã lớp." : "Dành cho sinh viên toàn học phần."};
  }
  if (item.examClass!==current.examClass) return verify("Lớp thi khác với lịch đã lưu.",current);
  if (item.examClass && item.place && current.place && item.place!==current.place)
    return verify("Phòng thi khác với lịch đã lưu. Kiểm tra lại trên FAMI.",current);
  if (current.due === item.due) return {kind:"duplicate",reason:"Việc này đã có trong lịch với cùng thời hạn.",current};
  if (!item.previous) return verify("Hai hạn mâu thuẫn. Tin mới không nói rõ việc đổi hạn.",current);
  if (current.due !== item.previous) return verify("Hạn cũ trong tin khác với lịch đã lưu.",current);
  if (item.due <= current.due) return verify("Hạn gia hạn phải muộn hơn hạn cũ.",current);
  return {kind:"update",reason:"Khớp công việc, lớp và hạn cũ.",current};
}

export function commitItem(item:Candidate, decision:Decision, saved:Deadline[]) {
  if (decision.kind !== "new" && decision.kind !== "update") return saved;
  const current = decision.current;
  const replace = current && current.section === item.section;
  const { role, previous, ...entry } = item;
  const next: Deadline = {
    ...entry, previousDue:decision.kind==="update" ? current?.due : undefined, place:item.place || current?.place || "",
    id: replace ? current.id : crypto.randomUUID(), approved:new Date().toISOString()
  };
  return [...saved.filter(d => d.id !== next.id),next];
}
