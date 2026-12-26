const statusLine=document.querySelector("#status");
const button=document.querySelector("button");
async function init() {
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
  const url=new URL(tab.url || "about:blank");
  const fami=url.origin==="https://fami.hust.edu.vn" && /^\/sohoa(?:\/|$)/.test(url.pathname);
  const exams=fami && /^\/sohoa\/lich-thi\/?$/.test(url.pathname);
  const lt=fami && /^\/sohoa\/phong-hoc\/kiem-tra\/\d+\/?$/.test(url.pathname);
  if(fami && /^\/sohoa\/thi-lt\/?$/.test(url.pathname)) {
    statusLine.textContent="Mở lớp bằng mũi tên, chọn đúng chủ đề và tên tài liệu. Kiểm tra thời gian thi rồi mở lại Radar.";
    return;
  }
  const hust=url.origin==="https://e.hust.edu.vn" && /^\/students(?:\/|$)/.test(url.pathname);
  const mail=["https://outlook.office.com","https://outlook.office365.com","https://outlook.live.com","https://outlook.cloud.microsoft"].includes(url.origin) && /^\/mail(?:\/|$)/.test(url.pathname);
  if(fami || hust || mail) {
    statusLine.textContent=lt?"Chỉ nhập chủ đề đang hiển thị. Kiểm tra tên chủ đề phía trên bảng thời gian thi.":exams?"Chỉ nhập các dòng đang hiển thị vào hồ sơ cá nhân trên Radar.":
      mail?"Nhập phần đã bôi đen hoặc nội dung thư đang mở trên Outlook vào hồ sơ cá nhân.":
      hust && !url.pathname.startsWith("/students/news")?"Mở chuông thông báo trên eHUST trước khi nhập.":
      "Nhập phần đã bôi đen hoặc các thông báo đang hiển thị vào hồ sơ cá nhân. Mở bài để xem toàn văn.";
    button.hidden=false;
    button.textContent=lt?"Nhập lịch thi LT":exams?"Nhập lịch thi":mail?"Nhập thư":"Nhập thông báo";
    button.onclick=async()=>{
      button.disabled=true;
      try {
        const target={tabId:tab.id};
        const [result]=await chrome.scripting.executeScript({target,files:[lt?"lt.js":exams?"fami.js":"bulletins.js"]});
        const rows=result?.result;
        if(!rows?.length || !exams && rows.some(r=>!r.text || r.text.length>30000)) {
          statusLine.textContent=lt?"Chưa thấy tên chủ đề hoặc thời gian thi. Chọn tài liệu và thử lại.":exams?"Chưa đọc được lịch thi. Kiểm tra bảng và cuộn đến dòng cần nhập.":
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
  show(await invoke("check"));
}
function failed() {
  button.hidden=true;
  statusLine.textContent="Không truy cập được tab này. Kiểm tra quyền của Chrome và mở lại trang.";
}
init().catch(failed);
