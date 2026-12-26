import { useEffect,useState } from "react";
import { Download,X } from "lucide-react";

const dismissed="radar-extension-dismissed";

export function ExtensionPrompt() {
  const [show,setShow]=useState(false);
  useEffect(()=>{
    // The extension only installs on desktop Chromium browsers.
    if(!/Chrome\//.test(navigator.userAgent) || /Mobile|Android/.test(navigator.userAgent)) return;
    try {if(localStorage.getItem(dismissed)) return;} catch { /* Show it when storage is blocked. */ }
    // extension/bridge.js marks the page once Chrome has injected it.
    const timer=setTimeout(()=>setShow(!document.documentElement.dataset.radarExtension),1000);
    return ()=>clearTimeout(timer);
  },[]);
  if(!show) return null;
  return <section className="card install" aria-labelledby="install-title">
    <div className="row">
      <h2 className="line" id="install-title"><Download/>Cài tiện ích Radar</h2>
      <button className="plain square" aria-label="Ẩn hướng dẫn cài tiện ích" title="Ẩn" onClick={()=>{
        try {localStorage.setItem(dismissed,"1");} catch { /* Hide it for this visit. */ }
        setShow(false);
      }}><X/></button>
    </div>
    <p>Tiện ích giúp nhận tin từ Teams, Messenger, Outlook và cổng trường. Chưa cài vẫn dán tin được.</p>
    <a className="download" href="/deadline-radar-extension.zip" download><Download/>Tải tiện ích</a>
    <ol>
      <li>Giải nén tệp vừa tải.</li>
      <li>Mở <strong>chrome://extensions</strong>, bật <strong>Chế độ dành cho nhà phát triển</strong>, chọn <strong>Tải tiện ích đã giải nén</strong> rồi chọn thư mục <strong>deadline-radar-extension</strong>.</li>
      <li>Quay lại đây và tải lại trang.</li>
    </ol>
  </section>;
}
