// The class link opens the first topic. Read the displayed title, never the expanded menu.
(()=>{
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
})();
