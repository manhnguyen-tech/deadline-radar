import type { Calendar, Deadline } from "./domain.ts";
import { profileError, validTime } from "./validate.ts";

function isDeadline(d: Deadline) {
  return [d.id,d.term,d.course,d.task,d.due,d.approved,d.quote,d.source].every(s => typeof s === "string" && s.trim())
    && (d.previousDue===undefined || (typeof d.previousDue==="string" && validTime(d.previousDue) && d.previousDue<d.due))
    && (d.acknowledged===undefined || typeof d.acknowledged==="boolean")
    && typeof d.place === "string" && validTime(d.due)
    && [d.section,d.cohort,d.faculty,d.group,d.examClass,d.courseCode].every(s => s === undefined || typeof s === "string");
}

export function readCalendar(raw: string | null, fallback: Calendar): Calendar {
  if (raw === null) return fallback;
  const data = JSON.parse(raw);
  if (data.version !== 1 || !data.profile || profileError(data.profile)
    || !Array.isArray(data.deadlines) || !data.deadlines.every(isDeadline))
    throw new Error("Dữ liệu không hợp lệ.");
  return data;
}

export function saveCalendar(key: string, before: string | null, value: Calendar) {
  if (localStorage.getItem(key) !== before)
    throw new Error("Lịch đã đổi ở cửa sổ khác. Tải lại trang để kiểm tra trước khi lưu.");
  const raw = JSON.stringify(value);
  localStorage.setItem(key,raw);
  return raw;
}
