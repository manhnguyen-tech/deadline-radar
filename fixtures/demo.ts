import { faculty, type Calendar, type Candidate } from "../lib/domain.ts";

export const famiUrl = "https://fami.hust.edu.vn/thong-bao-sinh-vien/2026-2-trien-khai-cong-tac-dang-ky-nguyen-vong-thuc-hien-cac-hoc-phan-do-an-thuc-tap-ky-2026-2/";
const student = "Sinh viên đăng ký nguyện vọng GVHD từ 21/12/2026 - 15h00 ngày 10/01/2027";
const teacher = "Giảng viên duyệt từ 21/12/2026 - 15h00 ngày 12/01/2027.";
const internship = "Thực tập kỹ thuật • Sinh viên đăng ký đến 15:00 ngày 25/03/2027.";
const base = { course:"Đồ án 2", term:"2026.2", role:"Sinh viên" } as const;
const registration = { ...base, faculty, source:"FAMI (rút gọn)", place:"eHUST" };
const report = { ...base, section:"162345", task:"Báo cáo tuần 3", source:"Tin mẫu", place:"LMS" };
const old = "2027-01-06T17:00";
const extension = "Đồ án 2, chỉ lớp 162345, Báo cáo tuần 3 trên LMS, gia hạn từ 17:00 ngày 06/01/2027 đến 20:00 ngày 08/01/2027.";
const conflict = "Đồ án 2, lớp 162345, Báo cáo tuần 3 trên LMS, hạn 18:00 ngày 07/01/2027.";

export const examples: {title:string; text:string; items:Candidate[]}[] = [
  {
    title:"Đăng ký Đồ án 2",
    text:["FAMI • Khoa Toán - Tin • Kỳ 2026.2 • Đăng ký trên eHUST",
      "Đồ án 2 và Đồ án tốt nghiệp",student,teacher,internship].join("\n"),
    items:[
      {...registration, task:"Đăng ký nguyện vọng giảng viên hướng dẫn", quote:student, due:"2027-01-10T15:00"},
      {...registration, role:"Giảng viên", task:"Duyệt nguyện vọng", quote:teacher, due:"2027-01-12T15:00"},
      {...registration, course:"Thực tập kỹ thuật", task:"Đăng ký nguyện vọng thực tập", quote:internship, due:"2027-03-25T15:00"}
    ]
  },
  {title:"Gia hạn lớp 162345",text:extension,items:[{...report, quote:extension, previous:old, due:"2027-01-08T20:00"}]},
  {title:"Hai hạn mâu thuẫn",text:conflict,items:[{...report, quote:conflict, due:"2027-01-07T18:00"}]}
];

export const modes = ["Cá nhân","162345","162346"] as const;
export type Mode = typeof modes[number];
export function initialCalendar(mode: Mode): Calendar {
  if (mode === "Cá nhân") return {version:1,profile:null,deadlines:[]};
  return {
    version:1,
    profile:{cohort:"K69",faculty,term:base.term,courses:[{name:base.course,section:mode,code:""}]},
    deadlines:[{
      id:"report-"+mode,course:base.course,section:mode,term:base.term,task:report.task,
      place:report.place,source:report.source,due:old,approved:"2026-12-25T09:00:00+07:00",
      quote:"Đồ án 2, lớp "+mode+", Báo cáo tuần 3 trên LMS, hạn 17:00 ngày 06/01/2027."
    }]
  };
}
