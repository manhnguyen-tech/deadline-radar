// One pair of open tabs. Never persist message contents or tab identifiers.
const dashboards=new Set();
chrome.runtime.onMessage.addListener((data,sender,reply)=>{
  if(sender.url!==chrome.runtime.getURL("popup.html") || !["exams","bulletins"].includes(data?.type)) return;
  if(dashboards.size!==1) {reply({ok:false});return;}
  const [dashboard]=dashboards;
  chrome.tabs.sendMessage(dashboard.sender.tab.id,data,{frameId:0}).then(reply,()=>reply({ok:false}));
  return true;
});
let source;
chrome.runtime.onConnect.addListener(port=>{
  const sender=port.sender;
  if (!sender?.tab || sender.frameId!==0) return port.disconnect();
  if (port.name==="radar" && ["http://127.0.0.1:3000/","http://127.0.0.1:3030/"].includes(sender.url)) {
    dashboards.add(port);
    port.onDisconnect.addListener(()=>dashboards.delete(port));
    return;
  }
  const chat=port.name==="teams" && ["https://teams.microsoft.com","https://teams.cloud.microsoft"].includes(sender.origin) ? "Teams" :
    port.name==="messenger" && ["https://www.messenger.com","https://messenger.com","https://www.facebook.com"].includes(sender.origin) &&
      /^\/(?:messages\/)?(?:e2ee\/)?t\/[^/]+/.test(new URL(sender.url).pathname) ? "Messenger" : null;
  if (!chat ||
      source || dashboards.size!==1) return port.disconnect();
  const [dashboard]=dashboards;
  source=port;
  const tabId=sender.tab.id;
  function finish() {
    if (source!==port) return;
    source=undefined;
    dashboard.onDisconnect.removeListener(finish);
    port.disconnect();
    if (dashboards.has(dashboard)) dashboard.postMessage({type:"stop"});
    chrome.action.setBadgeText({tabId,text:""}).catch(()=>{});
  }
  dashboard.onDisconnect.addListener(finish);
  port.onDisconnect.addListener(finish);
  port.onMessage.addListener(data=>{
    if(source===port && data.type==="batch") dashboard.postMessage(data);
  });
  dashboard.postMessage({type:"start",chat});
  chrome.action.setBadgeText({tabId,text:"ON"}).catch(()=>{});
  port.postMessage({type:"ready"});
});
