// The class link opens the first topic. Read the displayed title, never the expanded menu.
globalThis.radarRead=(live=false)=>{
  if(location.origin==="https://fami.hust.edu.vn" && /^\/sohoa\/thi-lt\/?$/.test(location.pathname)) {
    const rows=[];
    for(const table of document.querySelectorAll("table")) {
      const headers=Array.from(table.querySelectorAll("thead th"),cell=>cell.innerText.trim());
      const keys=["Mã lớp","Mã học phần","Tên chủ đề"].map(k=>headers.indexOf(k));
      if(keys.includes(-1)) continue;
      for(const row of table.querySelectorAll("tbody tr")) {
        if(!row.checkVisibility({visibilityProperty:true})) continue;
        const [section,code,topic]=keys.map(k=>row.cells[k]?.innerText.trim());
        if(section && code && topic) rows.push({source:"FAMI Số hóa",url:location.origin+location.pathname,
          title:"Thi LT · "+code+" · "+topic,text:"Lớp "+section+" · "+topic+". Mở tài liệu của chủ đề để xem thời gian thi."});
      }
    }
    return rows.slice(0,100);
  }
  if(location.origin!=="https://fami.hust.edu.vn" || !/^\/sohoa\/phong-hoc\/kiem-tra\/\d+\/?$/.test(location.pathname)) return [];
  for(const table of document.querySelectorAll("table")) {
    if(!table.checkVisibility({visibilityProperty:true})) continue;
    const fields=new Map([...table.rows].filter(r=>r.cells.length===2).map(r=>
      [...r.cells].map(c=>c.innerText.trim().replace(/\s+/g," "))));
    const code=fields.get("Mã học phần"), range=fields.get("Thời gian thi");
    if(!code || !range || !fields.get("Tên học phần")) continue;
    let title="";
    for(let node=table;node && node!==document.body;node=node.parentElement) {
      const before=node.previousElementSibling;
      if(!before) continue;
      const line=before.innerText?.trim().split("\n").at(-1)?.trim();
      if(/^CĐ\s*\d+\s*[-–]/i.test(line)) {title=line;break;}
    }
    if(!title) return [];
    return [{source:"FAMI Số hóa",url:location.origin+location.pathname,title,
      text:[code,fields.get("Tên học phần"),title,range].join("\n")}];
  }
  return [];
};
void 0;
