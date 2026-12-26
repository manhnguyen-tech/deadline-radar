import {expect,test} from "@playwright/test";
import {examples} from "../fixtures/demo";

test("Lịch tháng, số tin, gia hạn và xác nhận đã biết",async({page},info)=>{
  const errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text());});
  await page.goto("/");
  const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
  await click("Dùng hồ sơ mẫu");
  const counts=page.locator(".overview strong");
  await expect(counts).toHaveText(["0","0","0","0","1"]);
  await page.locator("#notice").fill([examples[1].text,"Có ai nhặt được bút?",examples[1].text].join("\n"));
  await click("Phân tích");
  await expect(counts).toHaveText(["3","2","0","1","1"]);
  await expect(page.locator(".event.saved")).toHaveText(/17:00/);
  await page.locator(".event.pending").click();
  await page.keyboard.press("Escape");
  await expect(page.locator(".event.pending")).toBeFocused();
  await expect(counts).toHaveText(["3","2","2","1","1"]);
  await page.locator(".event.pending").click();
  await click("Cập nhật hạn");
  await expect(counts).toHaveText(["3","2","2","0","1"]);
  await expect(page.locator(".changes")).toContainText("+2 ngày 3 giờ");
  await expect(page.locator(".event.old")).toContainText("17:00");
  await click("Xem lịch");
  await expect(page.locator(".event.changed")).toBeFocused();
  await click("Tháng trước");
  await page.locator(".feed").getByText("Đã có trong lịch (1)").click();
  await page.locator(".feedRow").filter({hasText:"Báo cáo tuần 3"}).click();
  await expect(page.locator(".event.changed")).toBeFocused();
  await click("Tháng sau");
  await expect(page.locator(".monthHead")).toContainText("Tháng 2, 2027");
  await click("Xem");
  await expect(page.locator(".event.changed")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("dialog")).toContainText("20:00");
  await click("Đóng");
  await page.reload();
  await expect(page.locator(".event.changed")).toBeVisible();
  await click("Đã biết");
  await page.reload();
  await expect(page.locator(".event.old")).toHaveCount(0);
  await expect(page.locator(".event.saved")).toContainText("20:00");
  await click("Tháng trước");
  await page.locator(".locate").click();
  await expect(page.locator(".event.saved")).toBeFocused();
  await expect(page.locator(".changes")).toContainText("17:00");
  for(const width of info.project.name==="phone"?[320,375,430]:[768,1024,1440]) {
    await page.setViewportSize({width,height:850});
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("Nhận hàng loạt rồi hoàn tác vẫn giữ luồng duyệt từng mục",async({page})=>{
  await page.goto("/");
  await page.getByRole("button",{name:"Dùng hồ sơ mẫu",exact:true}).click();
  await page.locator("#notice").fill([
    "Đồ án 2, lớp 162345, Bài tập số 5 trên LMS, hạn 09:30 ngày 19/02/2027",
    "Đồ án 2, lớp 162345, Bài tập số 6 trên LMS, hạn 09:30 ngày 20/02/2027"
  ].join("\n"));
  await page.getByRole("button",{name:"Phân tích",exact:true}).click();
  await expect(page.getByRole("button",{name:/Nhận các mục rõ ràng \(2\)/})).toBeVisible();
  await page.getByRole("button",{name:/Nhận các mục rõ ràng \(2\)/}).click();
  await expect(page.getByRole("status")).toContainText("Đã lưu 2 hạn");
  await expect(page.locator(".agenda article")).toHaveCount(3);
  await page.getByRole("button",{name:"Hoàn tác",exact:true}).click();
  await expect(page.getByRole("status")).toContainText("Đã hoàn tác cập nhật lịch.");
  await expect(page.locator(".agenda article")).toHaveCount(1);
});
