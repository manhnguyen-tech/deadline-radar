import { normalize, type Profile } from "./domain.ts";

export function profileError(p: Profile) {
  if (!p.cohort.trim() || !p.faculty.trim() || !/^20\d\d\.[123]$/.test(p.term))
    return "Điền khóa, khoa và học kỳ theo dạng 2026.2.";
  if (!Array.isArray(p.courses) || !p.courses.length || p.courses.some(c => !c.name.trim() || typeof c.section!=="string" || !/^\d{4,10}$/.test(c.section) || typeof c.code !== "string"))
    return "Mỗi học phần cần tên và mã lớp gồm 4–10 chữ số.";
  if (new Set(p.courses.map(c => normalize(c.section))).size !== p.courses.length)
    return "Mã lớp bị trùng. Mỗi lớp chỉ cần nhập một lần.";
  return "";
}

// Local wall time in Hanoi. UTC here only checks calendar arithmetic independently of device zone.
export function validTime(value: string) {
  if (!/^20\d\d-\d\d-\d\dT\d\d:\d\d$/.test(value)) return false;
  const date = new Date(value + ":00Z");
  return Number.isFinite(+date) && date.toISOString().slice(0,16) === value;
}
