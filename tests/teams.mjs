import { chromium,expect } from "@playwright/test";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { tmpdir } from "node:os";
import { examples } from "../fixtures/demo.ts";
import { examRows,examProfile } from "../fixtures/sohoa.ts";
import { examUrl } from "../lib/fami.ts";

// An inactive test tab renders the popup, so Chrome won't issue an activeTab grant.
// Grant only the intercepted test origin in a temporary copy, never in extension/.
const ext=mkdtempSync(resolve(tmpdir(),"radar-fixture-"));
cpSync("extension",ext,{recursive:true});
// Accelerate the two-minute background refresh for a single synthetic portal.
const watchPath=resolve(ext,"watch.js");
writeFileSync(watchPath,readFileSync(watchPath,"utf8").replace("minutes*60000",
  '(url.endsWith("/students/refresh")?900:minutes*60000)'));
const path=resolve(ext,"manifest.json");
const manifest=JSON.parse(readFileSync(path,"utf8"));
expect(manifest.permissions).toEqual(["activeTab","scripting","storage"]);
expect(manifest.host_permissions).toBeUndefined();
manifest.host_permissions=["http://127.0.0.1/*","https://teams.cloud.microsoft/*","https://fami.hust.edu.vn/*",
  "https://e.hust.edu.vn/*","https://outlook.office.com/*","https://www.messenger.com/*"];
manifest.optional_host_permissions=manifest.optional_host_permissions.filter(h=>!manifest.host_permissions.includes(h));
writeFileSync(path,JSON.stringify(manifest));
// Chrome can navigate a worker-created tab before Playwright attaches its route.
const relayPath=resolve(ext,"relay.js");
writeFileSync(relayPath,readFileSync(relayPath,"utf8").replace("active:false,windowId","active:false,url:'about:blank',windowId"));
const ctx=await chromium.launchPersistentContext("",{channel:"chromium",headless:true,
  args:["--disable-extensions-except="+ext,"--load-extension="+ext]});
try {
  const worker=ctx.serviceWorkers()[0]??await ctx.waitForEvent("serviceworker");
  const radar=ctx.pages()[0];
  const errors=[];
  ctx.on("page",p=>p.on("pageerror",e=>errors.push(e.message)));
  radar.on("pageerror",e=>errors.push(e.message));
  const address="http://127.0.0.1:3030/";
  await radar.goto(address);
  await radar.getByText("Dùng hồ sơ mẫu").click();
  await expect(radar.locator("#radar-teams")).toHaveCount(1);
  const teams=await ctx.newPage();
  const row=text=>'<div data-tid="chat-pane-item"><div data-tid="chat-pane-message">'+text+'</div></div>';
  const task=examples[1].text;
  const other="Đồ án 2, lớp 162345, Bài tập 8, hạn 13:00 ngày 09/01/2027";
  await teams.route("**/*",route=>route.fulfill({contentType:"text/html",body:
    '<meta charset="utf-8"><h2 data-tid="chat-header-title">Nhóm thử A</h2><div role="log">'+
    row("Ai nhặt được bút?")+row(task)+'<div hidden>'+row(other)+'</div></div><aside>'+other+'</aside>'}));
  await teams.goto("https://teams.cloud.microsoft/v2/");
  const launch=async(tab=teams)=>{
    await tab.bringToFront();
    const opened=ctx.waitForEvent("page");
    await worker.evaluate(()=>chrome.tabs.create({active:false,url:chrome.runtime.getURL("popup.html")}));
    return opened;
  };
  let popup=await launch();
  const button=popup.locator("button");
  await expect(popup.locator("#status")).toContainText("Nhóm thử A");
  await expect(radar.locator(".feed")).toContainText("0 cần duyệt");
  await button.click();
  await expect(popup.locator("#status")).toContainText("Đang theo dõi");
  await popup.close();
  await expect(radar.locator(".teams")).toContainText("1 tin");
  await expect(radar.locator("#notice")).toBeHidden();
  await expect(radar.locator(".feed")).toContainText("1 cần duyệt");
  await expect(radar.locator(".feed")).not.toContainText("Bài tập 8");
  await expect(radar.locator("article")).toContainText("17:00");
  const add=html=>teams.locator('[role="log"]').evaluate((el,html)=>el.insertAdjacentHTML("beforeend",html),html);
  await add(row(task)+row("Hạn nộp bài là tối mai")+row(other));
  await expect(radar.locator(".teams")).toContainText("3 tin");
  await expect(radar.locator(".feed")).toContainText("2 cần duyệt");
  await expect(radar.locator(".feed")).toContainText("Cần xác minh (1)");
  await radar.locator(".feed").getByRole("button",{name:/Báo cáo tuần/}).click();
  await expect(radar.locator("dialog")).toContainText("Teams Web");
  await radar.getByText("Cập nhật hạn",{exact:true}).click();
  await expect(radar.locator("article")).toContainText("20:00");
  await teams.locator("h2").evaluate(el=>el.textContent="Nhóm thử B");
  await add(row(other.replace("8,","9,")));
  await expect(radar.locator(".teams")).toContainText("Đã dừng");
  await expect(radar.locator(".feed")).not.toContainText("Bài tập 9");
  popup=await launch();
  await popup.getByText("Theo dõi nhóm này").click();
  await expect(radar.locator(".teams")).toContainText("Đang theo dõi");
  await popup.close();
  await radar.getByText("Dừng theo dõi").click();
  await expect(radar.locator(".teams")).toContainText("Đã dừng");
  await add(row(other.replace("8,","10,")));
  await teams.waitForTimeout(500);
  await expect(radar.locator(".feed")).not.toContainText("Bài tập 10");
  popup=await launch();
  await popup.getByText("Theo dõi nhóm này").click();
  await expect(popup.locator("button")).toHaveText("Dừng theo dõi");
  await popup.getByText("Dừng theo dõi").click();
  await expect(radar.locator(".teams")).toContainText("Đã dừng");
  await popup.close();
  popup=await launch();
  await popup.getByText("Theo dõi nhóm này").click();
  await expect(radar.locator(".teams")).toContainText("Đang theo dõi");
  await popup.close();
  await radar.getByLabel("Hồ sơ đang dùng").selectOption("162346");
  await expect(radar.locator(".teams")).toHaveCount(0);
  await add(row(other.replace("162345","162346")));
  await teams.waitForTimeout(500);
  await expect(radar.locator(".feed")).toContainText("0 cần duyệt");
  await radar.getByLabel("Hồ sơ đang dùng").selectOption("162345");
  await radar.reload();
  await expect(radar.locator("article")).toContainText("20:00");
  await expect(radar.locator(".feed")).toContainText("0 cần duyệt");
  expect(await radar.evaluate(()=>JSON.stringify(localStorage))).not.toMatch(/Bài tập 8|tối mai/);
  expect(errors).toEqual([]);
  console.log("Teams fixture passed");
  const portal=await ctx.newPage();
  const columns=["ki_hoc","ma","ma_hp","ten_hp","loai","ngay_thi","kip_thi","phong_thi"];
  const render=cells=>'<div role="row">'+cells.map((v,i)=>
    '<span role="gridcell" col-id="'+columns[i]+'">'+v+'</span>').join('')+'</div>';
  await portal.route("**/*",route=>route.fulfill({contentType:"text/html",body:
    '<meta charset="utf-8">'+examRows.map(r=>render(r.with(4,""))).join("")+
    '<div hidden>'+render(examRows[0])+'</div><div style="height:200vh"></div>'+render(examRows[1])}));
  await portal.goto(examUrl);
  popup=await launch(portal);
  await popup.getByText("Nhập lịch thi",{exact:true}).click();
  await expect(popup.locator("#status")).toContainText("hồ sơ cá nhân");
  await popup.close();
  await radar.clock.setFixedTime(new Date("2026-12-26T09:00:00+07:00"));
  await radar.getByLabel("Hồ sơ đang dùng").selectOption("Cá nhân");
  for(const [label,value] of [["Khóa",examProfile.cohort],["Khoa",examProfile.faculty],["Học kỳ",examProfile.term]])
    await radar.getByLabel(label,{exact:true}).fill(value);
  for(const [i,c] of examProfile.courses.entries()){
    if(i) await radar.getByText("Thêm học phần").click();
    for(const [label,value] of [["Học phần",c.name],["Mã lớp",c.section],["Mã HP",c.code]])
      await radar.getByLabel(label,{exact:true}).nth(i).fill(value);
  }
  await radar.getByText("Lưu hồ sơ").click();
  await expect(radar.locator(".fami")).toContainText("Nhập lịch thi");
  const importExams=async()=>{
    popup=await launch(portal);
    await popup.getByText("Nhập lịch thi",{exact:true}).click();
    await expect(popup.locator("#status")).toContainText("Đã gửi 4 dòng");
    await popup.close();
    await radar.bringToFront();
  };
  await importExams();
  await expect(radar.locator(".fami")).toContainText("2 lịch thi phù hợp · 2 đã qua");
  await expect(radar.locator(".feed")).toContainText("2 cần duyệt");
  await expect(radar.locator("article")).toHaveCount(0);
  for(const row of examRows.slice(0,2)){
    await radar.locator(".feedRow").filter({hasText:row[3]}).click();
    await expect(radar.locator("dialog")).toContainText("09:30 · "+row[5]);
    await expect(radar.locator("dialog")).toContainText("Lớp thi "+row[1]);
    await expect(radar.locator("dialog")).toContainText(row[7]);
    await radar.getByText("Lưu hạn",{exact:true}).click();
  }
  await radar.reload();
  await expect(radar.locator("article")).toHaveCount(2);
  await expect(radar.locator("article").first()).toContainText("Giải tích I");
  await importExams();
  await expect(radar.locator(".feed")).toContainText("Đã có trong lịch (2)");
  expect(await radar.evaluate(()=>JSON.stringify(localStorage))).not.toContain("08/11/2026");
  await radar.screenshot({path:".checks/fami-portal.png"});
  expect(errors).toEqual([]);
  console.log("FAMI Số hóa fixture passed");

  const mock=async(url,html)=>{
    const tab=await ctx.newPage();
    await tab.route("**/*",route=>route.fulfill({contentType:"text/html",body:'<meta charset="utf-8">'+html}));
    await tab.goto(url);
    return tab;
  };
  const importTab=async(tab,name="Nhập thông báo")=>{
    const ui=await launch(tab);
    await ui.getByText(name,{exact:true}).click();
    await expect(ui.locator("#status")).toContainText("Đã gửi");
    await ui.close();
  };
  const post="Giải tích I, lớp 900002, Bài tập 7, hạn 15:00 ngày 06/01/2027";
  const shared='<article><h3>Kế hoạch</h3><div class="article-body">Mở lớp mới</div></article>';
  const news=await mock("https://e.hust.edu.vn/students/news",
    '<a href="/students/news/a"><div class="news-item-info"><h3 class="news-item-info-title">Kế hoạch</h3>'+
    '<div class="news-item-info-excerpt">Mở lớp mới</div></div></a>');
  const personal=await mock("https://e.hust.edu.vn/students",shared+'<article>'+post+'</article>');
  const fami=await mock("https://fami.hust.edu.vn/sohoa",shared+'<article>'+post+'</article>');
  for(const tab of [news,personal,fami,news]) await importTab(tab);
  const feed=radar.locator(".feed");
  await feed.getByText("Thông báo (1)",{exact:true}).click();
  await feed.locator("summary").filter({hasText:"Kế hoạch"}).click();
  await expect(feed.locator("a")).toHaveCount(3);
  await expect(feed.locator("a").first()).toHaveAttribute("href","https://e.hust.edu.vn/students/news/a");
  await expect(feed).toContainText("1 cần duyệt");
  await feed.getByText("Bài tập 7",{exact:true}).click();
  await expect(radar.locator("dialog a")).toHaveCount(2);
  await radar.getByText("Lưu hạn",{exact:true}).click();
  await expect(radar.locator("article")).toHaveCount(3);
  const outlook=await mock("https://outlook.office.com/mail/inbox/id/test",
    '<div id="UniqueMessageBody">'+post.replace("tập 7","tập 8")+'</div><aside>'+post.replace("tập 7","tập 9")+'</aside>');
  await importTab(outlook,"Nhập thư");
  await expect(feed).toContainText("Outlook");
  await expect(feed).not.toContainText("Bài tập 9");
  await outlook.locator("aside").evaluate(node=>window.getSelection().selectAllChildren(node));
  await importTab(outlook,"Nhập thư");
  await expect(feed).toContainText("Bài tập 9");
  const chat=await mock("https://www.messenger.com/e2ee/t/1234",
    '<div role="main"><h2>Nhóm thử</h2><div role="grid"><div role="row"><span dir="auto">'+
    post.replace("tập 7","tập 10")+'</span></div></div></div>');
  popup=await launch(chat);
  await popup.getByText("Theo dõi nhóm này").click();
  await expect(radar.locator(".teams")).toContainText("Messenger");
  await popup.close();
  await expect(feed).toContainText("Bài tập 10");
  await chat.locator('[role="grid"]').evaluate((el,s)=>el.insertAdjacentHTML("beforeend",
    '<div role="row"><span dir="auto">'+s+'</span></div>'),post.replace("tập 7","tập 11"));
  await expect(feed).toContainText("Bài tập 11");
  await chat.locator("h2").evaluate(el=>el.textContent="Nhóm khác");
  await expect(radar.locator(".teams")).toContainText("Đã dừng");
  expect(await radar.evaluate(()=>JSON.stringify(localStorage))).not.toMatch(/Mở lớp mới|Bài tập (8|10|11)/);
  expect(errors).toEqual([]);
  const bell=await mock("https://e.hust.edu.vn/students/home",
    '<div class="ks-uni-portal-noti-popover"><div class="ant-list-item">'+post.replace("tập 7","tập 12")+'</div></div>');
  await importTab(bell);
  await expect(feed).toContainText("Bài tập 12");
  const lt=await mock("https://fami.hust.edu.vn/sohoa/phong-hoc/kiem-tra/100",
    '<h3>CĐ10 - Chủ đề mẫu</h3><table><tr><td>Mã học phần</td><td>'+examProfile.courses[0].code+
    '</td></tr><tr><td>Tên học phần</td><td>'+examProfile.courses[0].name+
    '</td></tr><tr><td>Thời gian thi</td><td>Từ ngày 14/12/2026 đến trước ngày 11/01/2027</td></tr></table>');
  await importTab(lt,"Nhập lịch thi LT");
  await expect(feed).toContainText("Thi LT · CĐ10");
  expect(errors).toEqual([]);
  console.log("Web, Outlook and Messenger fixtures passed");
  const inbox=await mock("https://outlook.office.com/mail/",
    '<div data-app-section="MessageList"><div role="listbox"><div role="option"><input type="checkbox">T<br>Ban tin<br>Chủ đề thử<br>12:30<br>Tin đầu</div></div></div>');
  const follow=async(tab,name="Theo dõi tab này")=>{
    const ui=await launch(tab);
    await ui.getByText(name,{exact:true}).click();
    await expect(ui.locator("#status")).toContainText("Đang theo dõi");
    await ui.close();
  };
  for(const tab of [bell,news,portal,fami]) await follow(tab);
  await follow(lt,"Theo dõi chủ đề này");
  await follow(inbox,"Theo dõi trích đoạn hộp thư đến");
  await follow(teams,"Theo dõi nhóm này");
  await follow(chat,"Theo dõi nhóm này");
  await expect(radar.locator(".teams button").filter({hasText:"Dừng theo dõi"})).toHaveCount(8);
  const append=async(tab,selector,html)=>tab.locator(selector).first().evaluate((el,s)=>el.insertAdjacentHTML("beforeend",s),html);
  const addMail=i=>append(inbox,'[role=listbox]','<div role="option">'+post.replace("tập 7","tập "+i)+'</div>');
  await expect(feed).toContainText("Chủ đề thử");
  await expect(feed).not.toContainText("Ban tin");
  await addMail(21);
  await append(bell,'.ks-uni-portal-noti-popover','<div class="ant-list-item">'+post.replace("tập 7","tập 22")+'</div>');
  await append(chat,'[role=grid]','<div role="row"><span dir="auto">'+post.replace("tập 7","tập 23")+'</span></div>');
  await add(row(post.replace("tập 7","tập 24")));
  for(const i of [21,22,23,24]) await expect(feed).toContainText("Bài tập "+i);
  await radar.getByTitle("Dừng Outlook",{exact:true}).click();
  await addMail(25);
  await news.reload();
  await append(news,"body",'<article>'+post.replace("tập 7","tập 26")+'</article>');
  await expect(feed).toContainText("Bài tập 26");
  await expect(feed).not.toContainText("Bài tập 25");
  await expect(radar.locator(".teams")).toContainText("tin mới");
  expect(errors).toEqual([]);
  console.log("Concurrent live sources, refresh and per-tab stop passed");
  const topicList=await mock("https://fami.hust.edu.vn/sohoa/thi-lt",
    "<table><thead><tr><th>Mã lớp</th><th>Mã học phần</th><th>Tên chủ đề</th><th>Điểm thi</th></tr></thead>"+
    "<tbody><tr><td>900002</td><td>MI1111E</td><td>CĐ9 - Mẫu</td><td>PRIVATE_SCORE</td></tr></tbody></table>");
  await follow(topicList);
  await expect(feed).toContainText("CĐ9 - Mẫu");
  await expect(feed).not.toContainText("PRIVATE_SCORE");
  let loads=0;
  const refreshed=await ctx.newPage();
  await refreshed.route("**/students/refresh",route=>route.fulfill({contentType:"text/html",body:
    '<meta charset="utf-8"><button class="btn-noti" onclick="this.nextElementSibling.hidden=false">Chuông</button>'+
    '<div hidden class="ks-uni-portal-noti-popover ant-popover-hidden"><div class="ant-list-item">'+
    post.replace("tập 7","tập "+(30+(++loads)))+'</div></div>'}));
  await refreshed.goto("https://e.hust.edu.vn/students/refresh");
  await follow(refreshed);
  await radar.bringToFront();
  await expect(feed).toContainText("Bài tập 31");
  await expect(feed).toContainText("Bài tập 32",{timeout:15000});
  await refreshed.close();
  await expect(radar.locator(".teams")).toContainText("Đã đóng tab");
  expect(errors).toEqual([]);
  console.log("Topic list, bell, scheduled background refresh and reconnect passed");
  for(const tab of [news,chat,inbox]) {
    const ui=await launch(tab);
    await ui.locator("input").check();
    await expect(ui.locator("#status")).toContainText("Đã lưu");
    await ui.close();
  }
  await ctx.route("https://outlook.office.com/**",route=>route.fulfill({contentType:"text/html",body:
    '<div data-app-section="MessageList"><div role="listbox"><div role="option">T<br>Ban tin<br>Auto Inbox<br>12:30<br>Tin đầu</div></div></div>'}));
  await inbox.close();
  const opening=ctx.waitForEvent("page");
  await radar.reload();
  const reopened=await opening;
  await reopened.goto(inbox.url());
  await expect(feed).toContainText("Auto Inbox",{timeout:10000});
  await expect(feed).toContainText("Bài tập 23");
  await expect(feed).toContainText("Bài tập 26");
  expect(ctx.pages().filter(p=>p.url()===news.url())).toHaveLength(1);
  await worker.evaluate(()=>chrome.storage.local.set({"source:https://e.hust.edu.vn/students/login-test":{url:"https://e.hust.edu.vn/students/login-test",title:""}}));
  const loginTab=ctx.waitForEvent("page");
  await radar.reload();
  const login=await loginTab;
  await login.route("**/*",r=>r.fulfill({contentType:"text/html",body:'<input type="password">'}));
  await login.goto("https://e.hust.edu.vn/students/login-test");
  await expect(radar.locator(".teams")).toContainText("Cần đăng nhập");
  const manage=await launch(radar);
  await expect(manage.locator("input")).toHaveCount(4);
  for(const box of await manage.locator("input").all()) {
    await box.uncheck();
    await expect(box).toBeEnabled();
  }
  await radar.reload();
  await expect(radar.locator("#radar-teams")).toHaveCount(1);
  await expect(radar.locator(".teams")).toHaveCount(0);
  expect(errors).toEqual([]);
  console.log("Saved sources restored, reused and disabled");
} finally {await ctx.close();}
