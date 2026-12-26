import {normalize} from "./domain.ts";
import {extract} from "./extract.ts";
import type {Notice} from "./feed.ts";

const portals={
  "FAMI Số hóa":"https://fami.hust.edu.vn/sohoa",
  "Quản lý đào tạo":"https://e.hust.edu.vn/students/news",
  "eHUST":"https://e.hust.edu.vn/students",
};
export type Reference={source:string;url?:string;published?:string;excerpt?:boolean};
type Bulletin=Notice & {references:Reference[]};

export function readBulletins(rows:unknown[],term:string):Bulletin[] {
  const result:Bulletin[]=[];
  for(const row of rows.slice(0,100)) {
    if(!row || typeof row!=="object") continue;
    const {source,text,title,url,published,excerpt}=row as Record<string,unknown>;
    if(typeof text!=="string" || !text.trim() || text.length>30000 ||
      typeof source!=="string" || (source!=="Outlook" && !Object.hasOwn(portals,source))) continue;
    const ref:Reference={source};
    if(source!=="Outlook") {
      if(typeof url!=="string" || url.length>2048 || !URL.canParse(url)) continue;
      const link=new URL(url);
      const path=link.origin+link.pathname;
      const base=portals[source as keyof typeof portals];
      if(path!==base && !path.startsWith(base+"/")) continue;
      ref.url=path;
      if(typeof published==="string" && published.length<=80) ref.published=published;
      ref.excerpt=excerpt===true;
    }
    const heading=typeof title==="string" && title.length<=500 ? title.trim() : "";
    const parsed=extract(text,null,term);
    const hasHint=parsed.warning || (heading && extract(heading,null,term).warning);
    const warning=!parsed.items.length && hasHint ? "Kiểm tra thời hạn trong tin gốc." : undefined;
    result.push({id:"import-"+crypto.randomUUID(),text,title:heading,references:[ref],
      method:source+" · Theo quy tắc",warning,items:parsed.items.map(item=>({...item,source}))});
  }
  return result;
}

// Keep distinct dates and scopes even when two posts share the same headline.
export function mergeBulletins(existing:Bulletin[],incoming:Bulletin[]) {
  const grouped=new Map<string,Bulletin>();
  const all=[...existing,...incoming];
  const full=all.filter(n=>n.references.some(r=>r.source==="Quản lý đào tạo" && !r.excerpt));
  for(const n of all) {
    const title=normalize(n.title||"");
    const body=normalize(n.text);
    // HUST writes a separate summary. Only the detail URL identifies the same article.
    const dates=body.match(/\d{1,2}[/:h.]\d{1,2}(?:[/.]\d{2,4})?/g) ?? [];
    if(title && !n.items.length && n.references.every(r=>r.excerpt && full.some(post=>
      post.references.some(other=>!other.excerpt && other.url===r.url && other.url?.includes("/students/news/")) &&
      normalize(post.title||"")===title && dates.every(date=>normalize(post.text).includes(date))))) continue;
    const key=JSON.stringify([n.references[0].source==="Outlook",title,body]);
    const previous=grouped.get(key);
    if(!previous) {grouped.set(key,n);continue;}
    const references=[...previous.references];
    for(const ref of n.references) {
      const index=references.findIndex(r=>r.source===ref.source && r.url===ref.url);
      if(index<0) references.push(ref);
      else if(references[index].excerpt && !ref.excerpt) references[index]=ref;
    }
    const source=[...new Set(references.map(r=>r.source))].join(" · ");
    grouped.set(key,{...previous,references,items:previous.items.map(item=>({...item,source}))});
  }
  return [...grouped.values()];
}
