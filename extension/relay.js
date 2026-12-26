// Session-only connections, one dashboard and any number of explicitly selected tabs.
const dashboards=new Set(), jobs=new Map();
function config(href) {
  const {origin,pathname:path}=new URL(href);
  if(origin==="https://fami.hust.edu.vn" && /^\/sohoa(?:\/|$)/.test(path)) {
    if(/^\/sohoa\/lich-thi\/?$/.test(path)) return {name:"Lịch thi FAMI",file:"fami.js",minutes:5};
    if(/^\/sohoa\/phong-hoc\/kiem-tra\/\d+\/?$/.test(path)) return {name:"Thi LT",file:"lt.js"};
    if(/^\/sohoa\/thi-lt\/?$/.test(path)) return {name:"Chủ đề Thi LT",file:"lt.js",minutes:5};
    if(/^\/sohoa\/sinh-vien\/quy-dinh\/?$/.test(path) || path==="/sohoa") return {name:"FAMI Số hóa",minutes:5};
    return;
  }
  if(origin==="https://e.hust.edu.vn" && /^\/students(?:\/|$)/.test(path))
    return /^\/students\/news(?:\/|$)/.test(path)?{name:"Quản lý đào tạo",minutes:5}:{name:"eHUST",minutes:2};
  if(["https://outlook.office.com","https://outlook.office365.com","https://outlook.live.com","https://outlook.cloud.microsoft"].includes(origin)
      && /^\/mail\/(?:\d+\/)?(?:inbox(?:\/.*)?)?$/i.test(path)) return {name:"Outlook"};
}
function emit(job,type,extra={}) {
  if(dashboards.has(job.dashboard)) job.dashboard.postMessage({...extra,type,id:job.id,chat:job.name});
}
function finish(job,reason="Đã dừng theo dõi") {
  if(jobs.get(job.id)!==job) return;
  jobs.delete(job.id);
  if(job.port) job.port.disconnect();
  else chrome.tabs.sendMessage(job.id,{type:"end",token:job.token}).catch(()=>{});
  emit(job,"stop",{reason});
  chrome.action.setBadgeText({tabId:job.id,text:""}).catch(()=>{});
}
function start(job) {
  jobs.set(job.id,job);
  emit(job,"start");
  chrome.action.setBadgeText({tabId:job.id,text:"ON"}).catch(()=>{});
}
async function attach(job) {
  const target={tabId:job.id};
  await chrome.scripting.executeScript({target,files:[job.file || "bulletins.js","watch.js"]});
  if(jobs.get(job.id)!==job) return;
  const [r]=await chrome.scripting.executeScript({target,func:options=>globalThis.radarWatch(options),
    args:[{url:job.url,name:job.name,minutes:job.minutes,token:job.token}]});
  if(!r?.result) throw Error("tab changed");
}
async function watch(data) {
  const id=data.tabId, old=jobs.get(id);
  if(data.action==="check") return {active:!!old};
  if(data.action==="stop") {if(old) finish(old);return {active:false};}
  const [dashboard]=dashboards;
  if(old || dashboards.size!==1 || !dashboard.personal)
    return {error:"Mở đúng một tab Radar với hồ sơ cá nhân đã lưu rồi thử lại."};
  const tab=await chrome.tabs.get(id);
  const settings=tab.url===data.url && config(tab.url);
  if(!settings) return {error:"Mở Hộp thư đến hoặc trang thông báo rồi thử lại."};
  const job={...settings,id,dashboard,url:tab.url,token:crypto.randomUUID()};
  start(job);
  try {await attach(job);return {active:jobs.has(id)};}
  catch {finish(job);return {error:"Không đọc được tab. Kiểm tra đăng nhập và mở lại tiện ích."};}
}
const lost="Mất kết nối · Kiểm tra đăng nhập và bật lại";
chrome.tabs.onUpdated.addListener((id,change)=>{
  const job=jobs.get(id);
  if(!job || job.port) return;
  if(change.url && change.url!==job.url)
    return finish(job,/login|signin|dang-nhap/i.test(change.url)?"Cần đăng nhập · Bật lại sau khi đăng nhập":lost);
  if(change.status==="complete" && job.loading) {
    job.loading=false;
    attach(job).catch(()=>finish(job,lost));
  }
  if(change.status==="loading") job.loading=true;
});
chrome.tabs.onRemoved.addListener(id=>{const job=jobs.get(id);if(job) finish(job,"Đã đóng tab");});
chrome.runtime.onMessage.addListener((data,sender,reply)=>{
  if(sender.url===chrome.runtime.getURL("popup.html")) {
    if(data?.type==="watch") {
      watch(data).then(reply,()=>reply({error:lost}));return true;
    }
    if(!["exams","bulletins"].includes(data?.type)) return;
    if(dashboards.size!==1) {reply({ok:false});return;}
    const [dashboard]=dashboards;
    chrome.tabs.sendMessage(dashboard.sender.tab.id,data,{frameId:0}).then(reply,()=>reply({ok:false}));
    return true;
  }
  const job=jobs.get(sender.tab?.id);
  if(!job || job.port || sender.frameId!==0 || job.token!==data?.token) return;
  if(data.type==="left") return finish(job,lost);
  if(data.type==="refresh" && job.minutes && !job.loading && !sender.tab.active && sender.tab.url===job.url) {
    job.loading=true;
    chrome.tabs.reload(job.id).catch(()=>finish(job,lost));
  }
  if(data.type==="scan") emit(job,"scan",{rows:data.rows,count:data.count,issue:data.issue,exams:job.file==="fami.js"});
  reply(true);
});
chrome.runtime.onConnect.addListener(port=>{
  const sender=port.sender;
  if(!sender?.tab || sender.frameId!==0) return port.disconnect();
  if(port.name==="radar" && ["http://127.0.0.1:3030/"].includes(sender.url)) {
    dashboards.add(port);
    port.onMessage.addListener(data=>{
      if(data.type==="profile" && !port.personal) {
        port.personal=data.personal;
        if(port.personal) restore(port);
      }
      if(data.type==="stop" && jobs.get(data.id)?.dashboard===port) finish(jobs.get(data.id));
      if(data.type==="count") chrome.action.setBadgeText({text:data.count?String(data.count):""}).catch(()=>{});
    });
    port.onDisconnect.addListener(()=>{
      dashboards.delete(port);
      for(const job of jobs.values()) if(job.dashboard===port) finish(job);
      chrome.action.setBadgeText({text:""}).catch(()=>{});
    });
    return;
  }
  const name=port.name==="teams" && ["https://teams.microsoft.com","https://teams.cloud.microsoft"].includes(sender.origin) ? "Teams" :
    port.name==="messenger" && ["https://www.messenger.com","https://messenger.com","https://www.facebook.com"].includes(sender.origin) &&
      /^\/(?:messages\/)?(?:e2ee\/)?t\/[^/]+/.test(new URL(sender.url).pathname) ? "Messenger" : null;
  const id=sender.tab.id;
  if(!name || jobs.has(id) || dashboards.size!==1) return port.disconnect();
  const [dashboard]=dashboards;
  const job={id,name,port,dashboard};
  start(job);
  port.onDisconnect.addListener(()=>finish(job));
  port.onMessage.addListener(data=>{
    if(jobs.get(id)!==job) return;
    if(data.type==="batch") emit(job,"batch",{messages:data.messages});
    if(data.type==="ping") emit(job,"ping",{offline:data.offline});
  });
  port.postMessage({type:"ready"});
});

async function restore(dashboard) {
  const current=()=>dashboards.size===1 && dashboards.has(dashboard);
  const saved=await chrome.storage.local.get(null);
  let placeholder=-1;
  for(const [key,source] of Object.entries(saved)) {
    if(!key.startsWith("source:") || !current()) continue;
    const {url,title}=source;
    const origin=new URL(url).origin;
    const settings=title?{name:origin.includes("teams.")?"Teams":"Messenger"}:config(url);
    if(!settings) continue;
    const job={...settings,id:placeholder--,dashboard,url,token:crypto.randomUUID()};
    resume().catch(()=>{
      if(current() && job.id<0) {
        emit(job,"start");
        emit(job,"stop",{reason:"Kiểm tra đăng nhập, quyền truy cập hoặc nhóm đã lưu rồi tải lại Radar"});
      }
    });
    async function resume() {
      if(!await chrome.permissions.contains({origins:[origin+"/*"]})) throw Error();
      const tabs=await chrome.tabs.query({windowId:dashboard.sender.tab.windowId});
      if(!current()) return;
      const tab=tabs.find(t=>t.url===url || t.pendingUrl===url) ??
        await chrome.tabs.create({url,active:false,windowId:dashboard.sender.tab.windowId});
      const until=Date.now()+20000;
      while(current() && Date.now()<until) {
        if(jobs.has(tab.id)) break;
        const live=await chrome.tabs.get(tab.id);
        if(live.status==="complete" && !live.pendingUrl && live.url!==url && live.url!=="about:blank" && !title) throw Error();
        if(live.status==="complete" && live.url===url && !live.pendingUrl) {
          if(!current() || jobs.has(tab.id)) break;
          if(!title) {
            job.id=tab.id;
            start(job);
            try {await attach(job);} catch {finish(job,lost);}
            return;
          }
          const target={tabId:tab.id};
          await chrome.scripting.executeScript({target,files:["chat.js"]});
          if(!current()) return;
          const [result]=await chrome.scripting.executeScript({target,
            func:source=>globalThis.radarChat(source),args:[source]});
          if(result?.result) break;
        }
        await new Promise(resolve=>setTimeout(resolve,500));
      }
      if(!jobs.has(tab.id)) throw Error();
    }
  }
}
