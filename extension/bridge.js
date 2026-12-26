if (["http://127.0.0.1:3030/"].includes(location.href) && window===top) {
  document.documentElement.dataset.radarExtension="1";
  let channel;
  const target=()=>["http://127.0.0.1:3030/"].includes(location.href) && document.getElementById("radar-teams");
  chrome.runtime.onMessage.addListener((data,sender,reply)=>{
    if(sender.id!==chrome.runtime.id || !["exams","bulletins"].includes(data?.type)) return;
    const el=target();
    const ok=!!el && el.dataset.exams==="true" && channel?.element===el &&
      channel.key===el.dataset.profile && !document.querySelector("dialog[open]");
    if(!ok) {reply({ok:false});return;}
    const accepted=!el.dispatchEvent(new CustomEvent("radar-"+data.type,{
      detail:JSON.stringify(data.rows),cancelable:true
    }));
    reply({ok:accepted});
  });
  function send(element,data) {
    element.dispatchEvent(new CustomEvent("radar-import",{detail:JSON.stringify(data)}));
  }
  function sync() {
    const element=target();
    if(channel && (!element || channel.element!==element || channel.key!==element.dataset.profile)){
      channel.port.disconnect();
      channel=null;
    }
    if(!element || channel || !chrome.runtime?.id) return;
    const port=chrome.runtime.connect({name:"radar"});
    channel={port,element,key:element.dataset.profile};
    port.postMessage({type:"profile",personal:element.dataset.exams==="true"});
    port.onMessage.addListener(data=>{
      if(channel?.port===port && target()===element && channel.key===element.dataset.profile)
        send(element,data);
    });
    port.onDisconnect.addListener(()=>{
      if(channel?.port!==port) return;
      channel=null;
      send(element,{type:"stop"});
      setTimeout(sync,500);
    });
  }
  setInterval(()=>channel?.port.postMessage({type:"ping"}),20000);
  new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["data-profile"]});
  document.addEventListener("radar-count",event=>{
    const count=Number(event.detail);
    if(Number.isSafeInteger(count) && count>=0) channel?.port.postMessage({type:"count",count});
  });
  document.addEventListener("radar-stop",event=>{
    if(event.detail) return channel?.port.postMessage({type:"stop",id:Number(event.detail)});
    if(!channel) return;
    const {port,element}=channel;
    channel=null;
    port.disconnect();
    send(element,{type:"stop"});
    sync();
  });
  sync();
}
