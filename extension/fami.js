// Read the exam grid once. FAMI can omit the room column on narrow screens.
globalThis.radarRead=(live=false)=>{
  if(location.origin!=="https://fami.hust.edu.vn" || location.pathname.replace(/\/$/,"")!=="/sohoa/lich-thi") return [];
  const columns=["ki_hoc","ma","ma_hp","ten_hp","loai","ngay_thi","kip_thi"];
  const rows=[];
  for(const row of document.querySelectorAll('[role="row"]')) {
    if(!row.checkVisibility({visibilityProperty:true,opacityProperty:true}) ||
       row.closest('[aria-hidden="true"]')) continue;
    const rect=row.getBoundingClientRect();
    let top=Math.max(0,rect.top),bottom=Math.min(innerHeight,rect.bottom);
    for(let p=row.parentElement;p;p=p.parentElement) {
      if(getComputedStyle(p).overflowY==="visible") continue;
      const bounds=p.getBoundingClientRect();
      top=Math.max(top,bounds.top);
      bottom=Math.min(bottom,bounds.bottom);
    }
    if(top>=bottom || rect.right<=0 || rect.left>=innerWidth) continue;
    const cells=columns.map(key=>row.querySelector('[role="gridcell"][col-id="'+key+'"]'));
    if(cells.every(cell=>cell && cell.checkVisibility({visibilityProperty:true}))) {
      const values=cells.map(cell=>cell.innerText.trim());
      const room=row.querySelector('[role="gridcell"][col-id="phong_thi"]');
      if(room?.checkVisibility({visibilityProperty:true}) && room.innerText.trim()) values.push(room.innerText.trim());
      rows.push(values);
    }
  }
  return rows.slice(0,100);
};
void 0;
