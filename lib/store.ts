import { useState } from "react";
import { initialCalendar, type Mode } from "../fixtures/demo";
import type { Calendar } from "./domain";
import { readCalendar, saveCalendar } from "./storage";

export function useCalendar(mode: Mode) {
  const key = "deadline-radar:" + mode;
  const [snapshot,setSnapshot] = useState(() => {
    const fallback = initialCalendar(mode);
    try {
      const raw = localStorage.getItem(key);
      return {raw,data:readCalendar(raw,fallback),blocked:false};
    } catch {
      return {raw:null,data:fallback,blocked:true};
    }
  });
  const [error,setError] = useState("");
  function save(data:Calendar) {
    try {
      if (snapshot.blocked) throw new Error("Không đọc được lịch. Kiểm tra quyền lưu của trình duyệt rồi tải lại.");
      const raw = saveCalendar(key,snapshot.raw,data);
      setSnapshot({raw,data,blocked:false});
      setError("");
      return true;
    } catch (e) {
      setError("Chưa lưu. " + (e instanceof Error && !(e instanceof DOMException)
        ? e.message : "Kiểm tra quyền và dung lượng lưu trữ rồi thử lại."));
      return false;
    }
  }
  return {data:snapshot.data,save,error,blocked:snapshot.blocked};
}
