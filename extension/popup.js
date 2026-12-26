const statusLine=document.querySelector("#status");
const button=document.querySelector("button");
async function init() {
  const [tab]=await chrome.tabs.query({active:true,currentWindow:true});
  if (!tab.url || new URL(tab.url).origin!=="https://teams.microsoft.com") {
    statusLine.textContent="Hãy mở nhóm thử nghiệm trên teams.microsoft.com rồi bấm lại biểu tượng Radar.";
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
