export type Course = { name: string; code: string; section: string };
export type Profile = { cohort: string; faculty: string; term: string; courses: Course[] };
export type Scope = {
  course: string; section?: string; term: string;
  cohort?: string; faculty?: string; group?: string;
  examClass?: string; courseCode?: string;
};
export function classLabel(item:Scope) {
  if(item.examClass) return "Lớp thi "+item.examClass;
  return item.section?"Lớp "+item.section:"Toàn học phần";
}
export type Entry = Scope & {
  task: string; due: string; place: string; quote: string; source: string;
};
export type Candidate = Entry & {
  role: "Sinh viên" | "Giảng viên" | "Doanh nghiệp" | "Chưa rõ";
  previous?: string;
};
export type Deadline = Entry & { id: string; approved: string; previousDue?: string; acknowledged?: boolean };
export type Calendar = { version: 1; profile: Profile | null; deadlines: Deadline[] };

export function normalize(value: string) {
  return value.normalize("NFC").trim().replace(/\s+/g," ").toLowerCase();
}
export function displayTime(value: string) {
  return value.slice(11) + " · " + value.slice(0,10).split("-").reverse().join("/");
}
export const faculty = "Toán - Tin";
export const blankCourse = {name:"", code:"", section:""};
export const initialProfile: Profile = {
  cohort:"", faculty:"", term:"2026.2", courses:[blankCourse]
};
