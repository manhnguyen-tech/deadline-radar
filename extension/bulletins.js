// Read only the selection, an open message, or rendered announcement containers.
(()=>{
  const {origin,pathname}=location;
  const fami=origin==="https://fami.hust.edu.vn" && /^\/sohoa(?:\/|$)/.test(pathname);
  const hust=origin==="https://e.hust.edu.vn" && /^\/students(?:\/|$)/.test(pathname);
  const mail=["https://outlook.office.com","https://outlook.office365.com","https://outlook.live.com","https://outlook.cloud.microsoft"].includes(origin) && /^\/mail(?:\/|$)/.test(pathname);
  if(!fami && !hust && !mail) return [];
  const news=hust && /^\/students\/news(?:\/|$)/.test(pathname);
  const source=mail?"Outlook":fami?"FAMI Số hóa":news?"Quản lý đào tạo":"eHUST";
  function link(node) {
    if(mail) return;
    const a=node?.closest("a[href]") || node?.querySelector("a[href]");
    const url=new URL(a?.href || location.href,location.href);
    if(url.origin===origin && (fami?/^\/sohoa(?:\/|$)/:/^\/students(?:\/|$)/).test(url.pathname))
      return origin+url.pathname;
    return origin+pathname;
  }
  const selection=window.getSelection();
  const editable='input,textarea,[contenteditable="true"],[role="textbox"]';
  if(selection?.toString().trim() && !selection.anchorNode?.parentElement?.closest(editable) &&
     !selection.focusNode?.parentElement?.closest(editable)) {
    return [{source,text:selection.toString().trim(),url:link()}];
  }
  const visible=node=>node.checkVisibility({visibilityProperty:true,opacityProperty:true}) &&
    !node.closest(editable+',[aria-hidden="true"]') && !node.querySelector(editable);
  const find=selectors=>Array.from(document.querySelectorAll(selectors)).filter(visible);
  const text=(node,selectors)=>node.querySelector(selectors)?.innerText?.trim() || "";
  if(mail) {
    // Multiple open messages in one conversation need an explicit selection.
    for(const selector of ['[data-app-section="MailReadCompose"] [id^="UniqueMessageBody"]',
      '[id^="UniqueMessageBody"]','[data-testid="message-body"]','[data-app-section="MailReadCompose"] [role="document"]']) {
      const bodies=find(selector);
      if(bodies.length>1) return [];
      if(bodies.length===1) return [{source,text:bodies[0].innerText.trim()}];
    }
    return [];
  }
  if(hust && !news) {
    const alerts=find(".ks-uni-portal-noti-popover .ant-list-item");
    if(alerts.length) return alerts.slice(0,100).map(node=>({source,text:node.innerText.trim(),url:link(node)})).filter(r=>r.text);
  }
  const [detail]=find(".detail-news-page-view-content");
  if(detail) return [{source,title:text(detail,".detail-news-header-title"),
    published:text(detail,".detail-news-header-date"),text:text(detail,".detail-news-page-view-body"),url:link()}];
  const cards=find(".news-item-info, .notification-item, .announcement-item, [data-notification-id], .ant-list-item-meta, article");
  return cards.filter(node=>!cards.some(parent=>parent!==node && parent.contains(node)))
    .slice(0,100).map(node=>{
      const title=text(node,".news-item-info-title, .ant-list-item-meta-title, .notification-title, h1, h2, h3, h4");
      const body=text(node,".news-item-info-excerpt, .ant-list-item-meta-description, .notification-content, .announcement-content, .article-body");
      return {source,title,text:body || node.innerText.trim(),url:link(node),
        excerpt:node.matches(".news-item-info"),published:text(node,".news-item-date, time, .notification-date")};
    });
})();
