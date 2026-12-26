import { examples } from "../fixtures/demo.ts";
import type { Candidate } from "./domain.ts";

export type Result = { method:string; items:Candidate[]; warning?:string };
export function extract(text:string, example:number | null, term:string):Result {
  const chosen = example === null ? undefined : examples[example];
  if (chosen && text === chosen.text) return {method:"Dữ liệu mẫu",items:chosen.items};
  return {method:"Văn bản tự nhập",items:[],warning:"Hãy chọn một ví dụ để thử dữ liệu mẫu."};
}
