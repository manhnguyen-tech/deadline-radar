// One pair of open tabs. Never persist message contents or tab identifiers.
const dashboards=new Set();
let source;
chrome.runtime.onConnect.addListener(port=>{
  const sender=port.sender;
  if (!sender?.tab || sender.frameId!==0) return port.disconnect();
  if (port.name==="radar" && sender.url==="http://127.0.0.1:3000/") {
    dashboards.add(port);
    port.onDisconnect.addListener(()=>dashboards.delete(port));
    return;
  }
  if (port.name!=="teams" || sender.origin!=="https://teams.microsoft.com" ||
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
  dashboard.postMessage({type:"start"});
  chrome.action.setBadgeText({tabId,text:"ON"}).catch(()=>{});
  port.postMessage({type:"ready"});
});
