import { normalize, type Candidate, type Profile, type Deadline } from "./domain.ts";
import type {Reference} from "./bulletins.ts";
import { extract, type Result } from "./extract.ts";
import { decide, type Decision } from "./match.ts";
import { examples, famiUrl } from "../fixtures/demo.ts";

export type Notice = Result & {
  id:string; text:string; url?:string; title?:string; published?:string; references?:Reference[];
};
export type Draft = Partial<Pick<Candidate,"due"|"place">>;
export type ReviewState = { edits:Record<string,Draft>; skipped:string[] };
export const emptyReview:ReviewState = {edits:{},skipped:[]};
type Evidence = { notice:Notice; original:Candidate };
export type Proposal = {
  id:string; item:Candidate; decision:Decision; evidence:Evidence[];
  conflicts:Evidence[]; edited:boolean; skipped:boolean;
};

export function readBatch(text:string, example:number|null, term:string):Notice[] {
  if (example!==null && examples[example]?.text===text) {
    return [{id:"sample",text,...extract(text,example,term),url:example===0?famiUrl:undefined}];
  }
  return text.split(/\r\n?|\n/).flatMap((line,i)=>line.trim()
    ? [{id:"line-"+i,text:line,...extract(line,null,term)}] : []);
}

export function canApprove(p:Proposal) {
  return !p.skipped && (p.decision.kind==="new" || p.decision.kind==="update");
}

export function buildFeed(notices:Notice[],profile:Profile,saved:Deadline[],review:ReviewState=emptyReview) {
  const proposals:Proposal[]=[];
  const chatter:Notice[]=[], warnings:Notice[]=[], bulletins:Notice[]=[];
  const groups=new Map<string,Proposal[]>();
  for (const notice of notices) {
    if (notice.warning) warnings.push(notice);
    else if (!notice.items.length) (notice.references ? bulletins : chatter).push(notice);
    notice.items.forEach((original,index)=>{
      const id=notice.id+":"+index;
      const draft=review.edits[id];
      const item=draft ? {...original,...draft} : original;
      const decision=decide(item,notice.text,profile,saved);
      const p:Proposal={id,item,decision,evidence:[{notice,original}],conflicts:[],
        edited:!!draft,skipped:review.skipped.includes(id)};
      // Only compare applicable, sourced dates. Never let a different class veto them.
      if (decision.kind!=="excluded" && item.role==="Sinh viên" && !item.group &&
          original.quote.trim() && notice.text.includes(original.quote)) {
        const key=JSON.stringify([item.term,normalize(item.course),item.section,
          item.examClass && item.task==="Lịch thi" ? item.examClass : normalize(item.task)]);
        const group=groups.get(key) ?? [];
        const same=group.find(q=>q.evidence[0].original.due===original.due && q.item.examClass===item.examClass &&
          (!q.evidence[0].original.place || !original.place || normalize(q.evidence[0].original.place)===normalize(original.place)) &&
          (!q.item.previous || !item.previous || q.item.previous===item.previous));
        if (same) {
          // Prefer the explicit change over a reminder with no previous date.
          if (item.previous && !same.item.previous) {
            p.evidence.push(...same.evidence);
            group[group.indexOf(same)]=p;
            proposals[proposals.indexOf(same)]=p;
          } else same.evidence.push(...p.evidence);
          return;
        }
        group.push(p);
        groups.set(key,group);
      }
      proposals.push(p);
    });
  }
  for (const group of groups.values()) {
    for (const p of group) {
      // A reminder of the exact saved date is compatible with an explicit extension.
      const rivals=group.filter(q=>q!==p &&
        !((q.decision.kind==="duplicate" || p.decision.kind==="duplicate") &&
          (q.item.due===p.item.previous || p.item.due===q.item.previous)));
      if (rivals.length) {
        p.conflicts=rivals.flatMap(q=>q.evidence);
      }
    }
    for (const p of group) {
      if (p.conflicts.length) p.decision={...p.decision,kind:"verify",
        reason:"Các tin về cùng một việc không thống nhất. Xác minh với lớp trước khi đổi lịch."};
    }
  }
  return {proposals,chatter,warnings,bulletins};
}
export type Feed = ReturnType<typeof buildFeed>;
