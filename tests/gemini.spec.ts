import {expect,test} from "@playwright/test";

test("Gemini và dự phòng ngoại tuyến",async({page,context})=>{
  const errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error") errors.push(m.text())});
  await page.goto("/");
  for(const [name,value] of Object.entries({"Khóa":"K70","Khoa":"Điện tử","Học phần":"Mạch điện","Mã lớp":"012347"}))
    await page.getByLabel(name,{exact:true}).fill(value);
  await page.getByRole("button",{name:"Lưu hồ sơ"}).click();
  const run=async(text:string)=>{
    await page.locator("#notice").fill(text);
    await page.getByRole("checkbox",{name:/Gemini/}).check();
    await page.locator("#analyze").click();
  };
  const dialog=page.locator("dialog");
  await run("Lớp 012347 môn Mạch điện nộp Bài tập số 5 trước 09:30 ngày 19/02/2027.");
  await expect(dialog).toContainText("Gemini AI",{timeout:12000});
  await expect(dialog).toContainText("09:30 · 19/02/2027");
  await dialog.getByText("Lưu hạn").click();
  await page.reload();
  await expect(page.locator("article")).toContainText("09:30");
  expect(errors).toEqual([]);
  await context.setOffline(true);
  await run("Mạch điện, lớp 012347, Bài tập số 6, hạn 10:00 ngày 31/02/2027");
  await expect(dialog).toContainText("Cần xác minh");
  await page.keyboard.press("Escape");
  await run("Mạch điện, lớp 012347, Bài tập số 6, hạn 10:00 ngày 21/02/2027");
  await expect(dialog).toContainText("Theo quy tắc");
  await expect(dialog).toContainText("10:00");
});
