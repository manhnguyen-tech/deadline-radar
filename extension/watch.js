// Runs in the isolated world of a tab explicitly selected in the popup.
globalThis.radarWatch=({url,name,minutes,token})=>{
  if(location.href!==url) return false;
  globalThis.radarEnd?.();
  let last="",lastSent=0,queued,opened=false,topic;
  const began=Date.now();
  let editing=false;
  function protectInput(event) {if(event.isTrusted) editing=true;}
  addEventListener("input",protectInput,true);
  function receive(data) {if(data.type==="end" && data.token===token) end();}
  function end() {
    observer.disconnect();
    removeEventListener("input",protectInput,true);
    clearTimeout(queued);
    clearInterval(timer);
    removeEventListener("scroll",queue,true);
    chrome.runtime.onMessage.removeListener(receive);
    delete globalThis.radarEnd;
  }
  function send(data) {
    if(!chrome.runtime?.id) return end();
    chrome.runtime.sendMessage({...data,token}).then(ok=>{if(!ok) end();},end);
  }
  function scan() {
    queued=null;
    if(location.href!==url) {
      send({type:"left"});
      end();
      return;
    }
    const rows=globalThis.radarRead(true);
    const now=Date.now();
    if(name==="eHUST" && !rows.length && !opened) {
      const bell=document.querySelector(".btn-noti");
      if(bell && !document.querySelector(".ks-uni-portal-noti-popover:not(.ant-popover-hidden)")) {
        opened=true;
        bell.click();
        return;
      }
    }
    if(name==="Thi LT" && rows.length) {
      topic??=rows[0].title;
      if(topic!==rows[0].title) return send({type:"left"});
    }
    const issue=document.querySelector('input[type=password]')?"Cần đăng nhập":
      !navigator.onLine?"Mất mạng":!rows.length && now-began>12000 ?
      (name==="eHUST"?"Mở chuông thông báo":"Chưa thấy dữ liệu · Kiểm tra đăng nhập"):"";
    const key=JSON.stringify([rows,issue]);
    if(key!==last || now-lastSent>=20000) {
      send({type:"scan",rows:key===last?[]:rows,issue,count:rows.length});
      last=key;lastSent=now;
    }
    // Refresh dedicated background tabs only. Never reload tests, mail or edits.
    if(minutes && now-began>=minutes*60000 && navigator.onLine &&
      !document.querySelector('input[type=password],[contenteditable=true],dialog[open]') &&
      !editing && !Array.from(document.querySelectorAll('input:not([type=checkbox]):not([type=radio]),textarea')).some(n=>
        n.getClientRects().length && !n.readOnly && n.value && n.value!==n.defaultValue)) {
      send({type:"refresh"});
    }
  }
  function queue() {if(!queued) queued=setTimeout(scan,350);}
  const observer=new MutationObserver(queue);
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["aria-hidden","hidden"]});
  const timer=setInterval(queue,5000);
  addEventListener("scroll",queue,true);
  chrome.runtime.onMessage.addListener(receive);
  globalThis.radarEnd=end;
  queue();
  return true;
};
void 0;
