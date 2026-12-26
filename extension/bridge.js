if (location.href==="http://127.0.0.1:3000/" && window===top) {
  let channel;
  const target=()=>location.href==="http://127.0.0.1:3000/" && document.getElementById("radar-teams");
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
  new MutationObserver(sync).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["data-profile"]});
  document.addEventListener("radar-stop",()=>{
    if(!channel) return;
    const {port,element}=channel;
    channel=null;
    port.disconnect();
    send(element,{type:"stop"});
    sync();
  });
  sync();
}
