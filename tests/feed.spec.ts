import { expect,test } from "@playwright/test";
import { examples } from "../fixtures/demo";
const chat=["Có ai nhặt được bút ở phòng học không?",examples[1].text,"Hạn nộp bài tập số 5 dời sang tối mai nhé."].join("\n");
const task="Đồ án 2, lớp 162345, Bài tập số 5, hạn 09:30 ngày 19/02/2027";

test("Dán ba tin, kiểm tra ngoài lề, duyệt đúng một lần và so hai lớp",async({page,context},info)=>{
  const errors:string[]=[];
  page.on("pageerror",error=>errors.push(error.message));
  page.on("console",msg=>{if(msg.type()==="error") errors.push(msg.text());});
  const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
  const shot=async(name:string)=>{
    expect(await page.evaluate(()=>[document.documentElement,...document.querySelectorAll("dialog")]
      .every(el=>el.scrollWidth<=el.clientWidth+1))).toBe(true);
    await page.screenshot({path:".checks/"+info.project.name+"-"+name+".png"});
  };
  await page.goto("/");
  await click("Dùng hồ sơ mẫu");
  await context.setOffline(true);
  const notice=page.locator("#notice"), list=page.locator("article");
  const feed=page.locator(".feed"), dialog=page.locator("dialog");
  const row=feed.getByRole("button",{name:/Báo cáo tuần 3/});
  const checkLayout=async()=>{
    const input=await page.locator(".composer, .compact").boundingBox();
    const calendar=await page.locator(".calendar").boundingBox();
    const news=await feed.boundingBox();
    expect(news!.y).toBeGreaterThan(input!.y+input!.height);
    if(info.project.name==="projector"){
      expect(calendar!.x).toBeGreaterThan(input!.x+input!.width);
      expect(calendar!.y).toBeCloseTo(input!.y);
    } else {
      expect(calendar!.y).toBeGreaterThan(news!.y+news!.height);
    }
  };
  await checkLayout();
  await notice.fill(chat);
  await click("Phân tích");
  await expect(feed).toContainText("1 cần duyệt");
  await feed.getByText("Cần xác minh (1)").click();
  await expect(feed.getByText(/tối mai/)).toBeVisible();
  await feed.getByText("Cần xác minh (1)").click();
  await feed.getByText("Ngoài lề (1)").click();
  await expect(feed.getByText(/nhặt được bút/)).toBeVisible();
  await shot("feed");
  await feed.getByText("Ngoài lề (1)").click();
  await row.press("Enter");
  await expect(dialog).toContainText("Theo quy tắc");
  await expect(dialog).toContainText("17:00 · 06/01/2027");
  await expect(dialog).toContainText("20:00 · 08/01/2027");
  await expect(list).toContainText("17:00");
  await checkLayout();
  await shot("compare");
  await page.keyboard.press("Escape");
  await expect(row).toBeFocused();
  await row.click();
  await click("Cập nhật hạn");
  await expect(list).toHaveCount(1);
  await expect(list).toContainText("20:00");
  await expect(feed).toContainText("0 cần duyệt");
  await shot("saved");
  await feed.getByText("Ngoài lề (1)").click();
  await expect(feed.getByText(/nhặt được bút/)).toBeVisible();
  await click("3 tin đã dán · Sửa");
  await expect(notice).toBeFocused();
  await expect(notice).toHaveValue(chat);
  await notice.fill(chat+"\n");
  await click("Phân tích");
  await expect(feed).toContainText("0 cần duyệt");
  await context.setOffline(false);
  await page.reload();
  await expect(list).toHaveCount(1);
  await expect(list).toContainText("20:00");
  await expect(notice).toHaveValue("");
  await list.getByLabel(/Nguồn/).click();
  await expect(list).toContainText(examples[1].text);
  expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toMatch(/nhặt được bút|tối mai/);
  await page.getByLabel("Hồ sơ đang dùng").selectOption("162346");
  await notice.fill(chat);
  await click("Phân tích");
  await feed.getByText("Không áp dụng (1)").click();
  await expect(row).toContainText("Chỉ dành cho lớp 162345");
  await expect(list).toContainText("17:00");
  expect(errors).toEqual([]);
});

test("Duyệt việc thứ hai trước, giữ nháp theo từng việc, chặn hai hạn trái nhau",async({page})=>{
  await page.goto("/");
  await page.getByText("Dùng hồ sơ mẫu").click();
  const input=page.locator("#notice"),run=page.locator("#analyze");
  const feed=page.locator(".feed"),dialog=page.locator("dialog");
  const first=feed.getByRole("button",{name:/Bài tập số 5/});
  await input.fill(task+"\n"+examples[1].text);
  await run.click();
  await expect(feed).toContainText("2 cần duyệt");
  await first.click();
  await dialog.getByText("Sửa đề xuất").click();
  await page.getByLabel("Nơi thực hiện").fill("LMS");
  await page.keyboard.press("Escape");
  await feed.getByRole("button",{name:/Báo cáo tuần/}).click();
  await dialog.getByText("Cập nhật hạn").click();
  await expect(feed).toContainText("1 cần duyệt");
  await first.click();
  await expect(dialog).toContainText("LMS");
  await dialog.getByText("Bỏ qua").click();
  await expect(feed).toContainText("0 cần duyệt");
  await page.getByRole("button",{name:"2 tin đã dán · Sửa"}).click();
  await input.fill([task,task.replace("09:30","10:30")].join("\n"));
  await run.click();
  await feed.getByText("Cần xác minh (2)").click();
  await first.last().click();
  await expect(dialog).toContainText("09:30");
  await expect(dialog).toContainText("10:30");
  await expect(dialog.getByText("Lưu hạn")).toHaveCount(0);
  await dialog.getByText("Bỏ qua").click();
  await expect(feed).toContainText("0 cần duyệt");
  await expect(page.locator("article")).toHaveCount(1);
});

test("Đoạn quá dài không bị cắt mất tin mâu thuẫn",async({page})=>{
  await page.goto("/");
  await page.getByText("Dùng hồ sơ mẫu").click();
  const input=page.locator("#notice");
  const message=task+"\n"+"x".repeat(6000)+"\n"+task.replace("09:30","10:30");
  await input.fill(message);
  await page.locator("#analyze").click();
  await expect(input).toHaveValue(message);
  await expect(page.getByRole("status")).toContainText("6.000");
  await expect(page.locator(".feed")).toContainText("0 cần duyệt");
});
