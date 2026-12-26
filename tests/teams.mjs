import { chromium,expect } from "@playwright/test";
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { tmpdir } from "node:os";
import { examples } from "../fixtures/demo.ts";

// An inactive test tab renders the popup, so Chrome won't issue an activeTab grant.
// Grant only the intercepted test origin in a temporary copy, never in extension/.
const ext=mkdtempSync(resolve(tmpdir(),"radar-fixture-"));
cpSync("extension",ext,{recursive:true});
const path=resolve(ext,"manifest.json");
const manifest=JSON.parse(readFileSync(path,"utf8"));
expect(manifest.permissions).toEqual(["activeTab","scripting"]);
expect(manifest.host_permissions).toBeUndefined();
manifest.host_permissions=["https://teams.microsoft.com/*"];
writeFileSync(path,JSON.stringify(manifest));
const ctx=await chromium.launchPersistentContext("",{channel:"chromium",headless:true,
  args:["--disable-extensions-except="+ext,"--load-extension="+ext]});
try {
  const worker=ctx.serviceWorkers()[0]??await ctx.waitForEvent("serviceworker");
  const radar=ctx.pages()[0];
  const errors=[];
  ctx.on("page",p=>p.on("pageerror",e=>errors.push(e.message)));
  radar.on("pageerror",e=>errors.push(e.message));
  const address="http://127.0.0.1:3000/";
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
  await teams.goto("https://teams.microsoft.com/v2/");
  const launch=async()=>{
    await teams.bringToFront();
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
} finally {await ctx.close();}
