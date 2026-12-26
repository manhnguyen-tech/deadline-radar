const statusLine=document.querySelector("#status");
const button=document.querySelector("button");
async function remember(url,title="",saved=false) {
  if(url.username || url.password || url.search && !saved) return;
  const key="source:"+url.href;
  const label=document.createElement("label");
  const box=document.createElement("input");
  box.type="checkbox";
  box.checked=!!(await chrome.storage.local.get(key))[key];
  label.style.display="block";
  label.append(box,saved?(title || url.host)+ " · "+url.pathname:"Tự mở và theo dõi khi vào Radar");
  label.style.overflowWrap="anywhere";
  document.body.append(label);
  box.onchange=async()=>{
    box.disabled=true;
    try {
      if(box.checked) {
        if(!await chrome.permissions.request({origins:[url.origin+"/*"]})) throw Error();
        await chrome.storage.local.set({[key]:{url:url.href,title}});
        statusLine.textContent="Đã lưu trên Chrome này. Mở lại Radar với hồ sơ cá nhân để tự kết nối.";
      } else {
        await chrome.storage.local.remove(key);
        statusLine.textContent="Đã tắt tự mở. Phiên đang theo dõi vẫn tiếp tục đến khi bạn dừng.";
      }
    } catch {
      box.checked=!box.checked;
      statusLine.textContent="Không đổi được lựa chọn. Kiểm tra quyền truy cập trang trong Chrome.";
    } finally {box.disabled=false;}
  };
}
async function init() {
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
  const url=new URL(tab.url || "about:blank");
  if(url.href==="http://127.0.0.1:3030/") {
    const sources=Object.entries(await chrome.storage.local.get(null)).filter(([k])=>k.startsWith("source:"));
    statusLine.textContent=sources.length?"Nguồn tự mở trên Chrome này. Bỏ chọn để tắt.":"Mở từng nguồn, bấm tiện ích rồi chọn Tự mở và theo dõi.";
    for(const [,s] of sources) await remember(new URL(s.url),s.title,true);
    return;
  }
  const fami=url.origin==="https://fami.hust.edu.vn" && /^\/sohoa(?:\/|$)/.test(url.pathname);
  const exams=fami && /^\/sohoa\/lich-thi\/?$/.test(url.pathname);
  const lt=fami && /^\/sohoa\/phong-hoc\/kiem-tra\/\d+\/?$/.test(url.pathname);
  const topics=fami && /^\/sohoa\/thi-lt\/?$/.test(url.pathname);
  const hust=url.origin==="https://e.hust.edu.vn" && /^\/students(?:\/|$)/.test(url.pathname);
  const mail=["https://outlook.office.com","https://outlook.office365.com","https://outlook.live.com","https://outlook.cloud.microsoft"].includes(url.origin) && /^\/mail(?:\/|$)/.test(url.pathname);
  if(fami || hust || mail) {
    statusLine.textContent=topics?"Danh sách chỉ có tên chủ đề. Mở lớp, chọn đúng chủ đề và tài liệu để nhập hạn.":lt?"Chỉ nhập chủ đề đang hiển thị. Kiểm tra tên chủ đề phía trên bảng thời gian thi.":exams?"Chỉ nhập các dòng đang hiển thị vào hồ sơ cá nhân trên Radar.":
      mail?"Nhập phần đã bôi đen hoặc nội dung thư đang mở trên Outlook vào hồ sơ cá nhân.":
      hust && !url.pathname.startsWith("/students/news")?"Mở chuông thông báo trên eHUST trước khi nhập.":
      "Nhập phần đã bôi đen hoặc các thông báo đang hiển thị vào hồ sơ cá nhân. Mở bài để xem toàn văn.";
    const watch=document.createElement("button");
    if(!fami || lt || topics || exams || /^\/sohoa(?:\/sinh-vien\/quy-dinh)?\/?$/.test(url.pathname)) button.after(watch);
    const label=mail?"Theo dõi trích đoạn hộp thư đến":lt?"Theo dõi chủ đề này":"Theo dõi tab này";
    const hint=mail?"Chỉ nhận tiêu đề và trích đoạn ở Hộp thư đến, không mở thư.":
      lt?"Theo dõi thay đổi trên chủ đề đang mở, không tải lại khi làm bài.":
      "Dùng tab riêng. Radar tự tải lại tab khi ở nền sau "+(hust&&!url.pathname.startsWith("/students/news")?"2":"5")+" phút.";
    const base=statusLine.textContent;
    const command=action=>chrome.runtime.sendMessage({type:"watch",action,tabId:tab.id,url:tab.url});
    function render(state) {
      watch.disabled=false;
      watch.textContent=state.active?"Dừng theo dõi":label;
      statusLine.textContent=state.error || (state.active?"Đang theo dõi. ":base+" ")+hint;
      watch.onclick=async()=>{
        watch.disabled=true;
        try {render(await command(state.active?"stop":"start"));} catch {watch.disabled=false;failed();}
      };
    }
    if(watch.isConnected) {
      render(await command("check"));
      if(!mail || /^\/mail\/(?:\d+\/)?(?:inbox\/?)?$/i.test(url.pathname)) await remember(url);
    }
    button.hidden=false;
    button.textContent=topics?"Nhập danh sách chủ đề":lt?"Nhập lịch thi LT":exams?"Nhập lịch thi":mail?"Nhập thư":"Nhập thông báo";
    button.onclick=async()=>{
      button.disabled=true;
      try {
        const target={tabId:tab.id};
        await chrome.scripting.executeScript({target,files:[lt||topics?"lt.js":exams?"fami.js":"bulletins.js"]});
        const [result]=await chrome.scripting.executeScript({target,func:()=>globalThis.radarRead()});
        const rows=result?.result;
        if(!rows?.length || !exams && rows.some(r=>!r.text || r.text.length>30000)) {
          statusLine.textContent=topics?"Danh sách chỉ có tên chủ đề. Mở lớp, chọn đúng chủ đề và tài liệu để nhập hạn.":lt?"Chưa thấy tên chủ đề hoặc thời gian thi. Chọn tài liệu và thử lại.":exams?"Chưa đọc được lịch thi. Kiểm tra bảng và cuộn đến dòng cần nhập.":
            "Chưa nhận diện được nội dung hoặc bài quá dài. Bôi đen phần cần lấy rồi thử lại.";
          return;
        }
        const response=await Promise.race([
          chrome.runtime.sendMessage({type:exams?"exams":"bulletins",rows}),
          new Promise(resolve=>setTimeout(()=>resolve(null),4000))
        ]);
        statusLine.textContent=response?.ok?"Đã gửi "+rows.length+(exams?" dòng":" tin")+". Mở Radar để kiểm tra.":
          "Mở đúng một tab Radar với hồ sơ cá nhân đã lưu, đóng hộp thoại rồi thử lại.";
      } catch {failed();}
      finally {button.disabled=false;}
    };
    return;
  }
  const messenger=["https://www.messenger.com","https://messenger.com","https://www.facebook.com"].includes(url.origin) &&
    /^\/(?:messages\/)?(?:e2ee\/)?t\/[^/]+/.test(url.pathname);
  if (!messenger && !["https://teams.microsoft.com","https://teams.cloud.microsoft"].includes(url.origin)) {
    statusLine.textContent="Mở FAMI Số hóa, eHUST, Quản lý đào tạo, thư Outlook hoặc nhóm Teams, Messenger trên web.";
    return;
  }
  const target={tabId:tab.id};
  async function invoke(command) {
    const [response]=await chrome.scripting.executeScript({
      target,func:action=>globalThis.radarChat(action),args:[command]
    });
    return response.result;
  }
  await chrome.scripting.executeScript({target,files:["chat.js"]});
  function show(state) {
    statusLine.textContent=state.message;
    button.hidden=!state.next;
    button.textContent=state.next==="stop"?"Dừng theo dõi":"Theo dõi nhóm này";
    button.disabled=false;
    button.onclick=async()=>{
      button.disabled=true;
      try { show(await invoke(state.next)); } catch { failed(); }
    };
  }
  const state=await invoke("check");
  show(state);
  if(state.title) await remember(url,state.title);
}
function failed() {
  button.hidden=true;
  statusLine.textContent="Không truy cập được tab này. Kiểm tra quyền của Chrome và mở lại trang.";
}
init().catch(failed);
