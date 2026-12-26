const statusLine=document.querySelector("#status");
const button=document.querySelector("button");
async function init() {
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
  if(tab.url && new URL(tab.url).origin==="https://fami.hust.edu.vn") {
    if(new URL(tab.url).pathname!=="/sohoa/lich-thi") {
      statusLine.textContent="Đăng nhập trên cổng số hóa FAMI và mở mục Lịch thi.";
      return;
    }
    statusLine.textContent="Chỉ nhập các dòng đang hiển thị vào hồ sơ cá nhân trên Radar.";
    button.hidden=false;
    button.textContent="Nhập lịch thi";
    button.onclick=async()=>{
      button.disabled=true;
      try {
        const [result]=await chrome.scripting.executeScript({target:{tabId:tab.id},files:["fami.js"]});
        const rows=result?.result;
        if(!rows?.length) {
          statusLine.textContent="Chưa đọc được lịch thi. Kiểm tra bảng và cuộn đến dòng cần nhập.";
          return;
        }
        const response=await Promise.race([
          chrome.runtime.sendMessage({type:"exams",rows}),
          new Promise(resolve=>setTimeout(()=>resolve(null),4000))
        ]);
        statusLine.textContent=response?.ok?"Đã gửi "+rows.length+" dòng. Mở Radar để xem lịch phù hợp và duyệt.":
          "Mở đúng một tab Radar tại http://127.0.0.1:3000/ với hồ sơ cá nhân đã lưu, đóng hộp thoại rồi thử lại.";
      } catch {failed();}
      finally {button.disabled=false;}
    };
    return;
  }
  if (!tab.url || new URL(tab.url).origin!=="https://teams.microsoft.com") {
    statusLine.textContent="Mở Lịch thi trên cổng số hóa FAMI hoặc nhóm trên Teams Web rồi bấm lại biểu tượng Radar.";
    return;
  }
  const target={tabId:tab.id};
  async function invoke(command) {
    const [response]=await chrome.scripting.executeScript({
      target,func:action=>globalThis.radarTeams(action),args:[command]
    });
    return response.result;
  }
  await chrome.scripting.executeScript({target,files:["teams.js"]});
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
  statusLine.textContent="Không truy cập được tab này. Kiểm tra quyền của Chrome và mở lại nhóm.";
}
init().catch(failed);
