// Runs in Chrome's isolated world, only after the user invokes the action.
if (!globalThis.radarChat) {
  const messenger=!["https://teams.microsoft.com","https://teams.cloud.microsoft"].includes(location.origin);
  const bodies=messenger
    ? '[role="row"] [dir="auto"],[data-message-id] [dir="auto"]'
    : '[data-tid="chat-pane-item"] [data-tid="chat-pane-message"]';
  function visible(node) {
    const rect=node.getBoundingClientRect();
    // A virtual list can keep rows mounted outside its scrollable area.
    for(let parent=node.parentElement;parent;parent=parent.parentElement) {
      if(getComputedStyle(parent).overflowY==="visible") continue;
      const clip=parent.getBoundingClientRect();
      if(rect.bottom<=clip.top || rect.top>=clip.bottom) return false;
    }
    return node.checkVisibility({visibilityProperty:true,opacityProperty:true}) &&
      rect.width>0 && rect.height>0 && rect.bottom>0 && rect.right>0 &&
      rect.top<innerHeight && rect.left<innerWidth && !node.closest('[aria-hidden="true"]');
  }
  function group() {
    const headers=messenger ? ['[role="main"] [role="banner"] [role="heading"]',
      '[role="main"] h2','[role="main"] [role="heading"]','[role="main"] h1','main h2'] :
      ['[data-tid="chat-header-title"]','[data-tid="chat-title"]',
      '[data-tid="chat-header"] [role="heading"]','[data-tid="chat-header"] h2',
      '[role="main"] h2','[role="main"] h1'];
    for (const selector of headers) {
      const nodes=[...document.querySelectorAll(selector)].filter(visible);
      if (nodes.length!==1) continue;
      const name=nodes[0].innerText.trim();
      if (!name || name.length>200) continue;
      if (messenger || !selector.startsWith('[role="main"]') || selected()?.innerText.includes(name)) return nodes[0];
    }
  }
  const selected=()=>document.querySelector('[role="treeitem"][aria-selected="true"]');
  let pending,session;
  function matches(lock) {
    return lock && location.href===lock.url && group()===lock.header &&
      lock.header.innerText.trim()===lock.title && selected()===lock.row &&
      lock.anchor.isConnected;
  }
  function stop() {
    if(!session) return;
    const {observer,port,timer,controller}=session;
    session=null;
    observer.disconnect();
    clearInterval(timer);
    controller.abort();
    port.disconnect();
  }
  const active=()=>({title:session.title,message:"Đang theo dõi “"+session.title+"”. Giữ nguyên nhóm và mở tab Radar.",next:"stop"});
  globalThis.radarChat=async action=>{
    if(typeof action==="object") {
      if(location.href!==action.url) return false;
      const state=await globalThis.radarChat("check");
      if(state.next!=="start" || pending.title!==action.title) return false;
      return (await globalThis.radarChat("start")).next==="stop";
    }
    if(action==="stop") {
      stop();
      return {message:"Đã dừng theo dõi."};
    }
    if(session && !matches(session)) stop();
    if(session) return active();
    if(action==="check") {
      const header=group();
      const items=[...document.querySelectorAll(bodies)].filter(node=>visible(node) &&
        (!messenger || node.closest('[role="main"], main')));
      const anchor=messenger ? items[0]?.closest('[role="grid"],[role="log"]') :
        items[0]?.closest('[role="log"],[data-tid="message-pane-list-runway"],[data-tid="chat-pane-list"]') ??
        items[0]?.closest('[data-tid="chat-pane-item"]')?.parentElement;
      if(!header || !anchor || anchor===document.body || items.some(item=>!anchor.contains(item))) return {message:"Chưa nhận diện được nhóm hoặc tin nhắn. Mở nhóm có tin đang hiển thị hoặc dán tin vào Radar."};
      pending={header,anchor,title:header.innerText.trim(),row:selected(),url:location.href};
      return {title:pending.title,message:"“"+pending.title+"” · Chỉ dùng với nhóm thử được phép. Tin hiển thị có dấu hiệu về hạn sẽ chuyển sang Radar trên máy này. Không gửi lên AI. Đổi nhóm sẽ dừng.",next:"start"};
    }
    if(action!=="start" || !matches(pending)) return {message:"Nhóm đã thay đổi. Mở lại tiện ích để chọn."};
    const lock=pending;
    pending=null;
    const port=chrome.runtime.connect({name:messenger?"messenger":"teams"});
    const ready=await new Promise(resolve=>{
      const timeout=setTimeout(()=>resolve(false),3000);
      port.onMessage.addListener(data=>{clearTimeout(timeout);resolve(data.type==="ready");});
      port.onDisconnect.addListener(()=>{clearTimeout(timeout);resolve(false);});
    });
    if(!ready || !matches(lock)) {
      port.disconnect();
      return {message:"Hãy mở đúng một tab Radar có hồ sơ, tải lại Radar sau khi cài tiện ích."};
    }
    const seen=new Set();
    const controller=new AbortController();
    const options={capture:true,signal:controller.signal};
    let queued=false;
    function scan() {
      queued=false;
      if(session?.port!==port) return;
      if(!matches(lock)) return stop();
      const messages=[];
      for(const node of document.querySelectorAll(bodies)) {
        if (!lock.anchor.contains(node) || !visible(node) || node.closest('[contenteditable="true"]')) continue;
        if(messenger && node.querySelector('[dir="auto"]')) continue;
        const text=node.innerText.trim();
        if(!text || text.length>6000 || seen.has(text) ||
          !/hạn|deadline|nộp|đăng ký|dời lịch|thứ |tối mai|ngày mai|\d{1,2}[:h/]\d{1,2}|\b(?:han nop|nop bai|gia han|dang ky|dl)\b/iu.test(text.normalize("NFC"))) continue;
        seen.add(text);
        messages.push(text);
        if(seen.size>500) seen.delete(seen.values().next().value);
        if(messages.length===100) {port.postMessage({type:"batch",messages:messages.splice(0)});}
      }
      if(messages.length) port.postMessage({type:"batch",messages});

    }
    function queue() {
      if(!queued) {queued=true;setTimeout(scan,250);}
    }
    const observer=new MutationObserver(records=>{
      if(!lock.anchor.isConnected || !lock.header.isConnected ||
        records.some(r=>r.target===lock.row && r.attributeName==="aria-selected" ||
          lock.header.contains(r.target) && lock.header.innerText.trim()!==lock.title)) return stop();
      queue();
    });
    session={...lock,observer,controller,port,timer:setInterval(()=>{
      if(!matches(lock)) return stop();
      port.postMessage({type:"ping",offline:!navigator.onLine});
    },20000)};
    observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,
      attributeFilter:["aria-selected","aria-hidden"]});
    addEventListener("scroll",queue,options);
    addEventListener("pagehide",stop,options);
    addEventListener("popstate",stop,options);
    addEventListener("keydown",event=>{
      if(event.target.closest('[role="treeitem"]') || event.altKey && /^Arrow/.test(event.key)) stop();
    },options);
    addEventListener("pointerdown",event=>{
      if(event.target.closest('[role="treeitem"],[role="link"],a[href]')) stop();
    },options);
    port.onDisconnect.addListener(()=>{if(session?.port===port) stop();});
    queue();
    return active();
  };
}
