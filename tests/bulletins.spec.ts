import {expect,test} from "@playwright/test";

test("Gộp tin ba cổng, kiểm tra nguồn, giữ hạn mâu thuẫn, đổi hồ sơ",async({page})=>{
  const errors:string[]=[];
  page.on("pageerror",err=>errors.push(err.message));
  page.on("console",msg=>{if(msg.type()==="error") errors.push(msg.text());});
  await page.goto("/");
  for(const [name,value] of [["Khóa","K70"],["Khoa","Toán-Tin"],["Học phần","Giải tích I"],["Mã lớp","900002"]])
    await page.getByLabel(name,{exact:true}).fill(value);
  await page.getByRole("button",{name:"Lưu hồ sơ"}).click();
  const send=async(text:string)=>page.locator("#radar-teams").evaluate((el,text)=>{
    const rows=[
      {source:"Quản lý đào tạo",url:"https://e.hust.edu.vn/students/news/a"},
      {source:"FAMI Số hóa",url:"https://fami.hust.edu.vn/sohoa"},
      {source:"eHUST",url:"https://e.hust.edu.vn/students"}
    ].map(ref=>({...ref,title:"Thông báo học phần",text}));
    el.dispatchEvent(new CustomEvent("radar-bulletins",{detail:JSON.stringify(rows)}));
  },text);
  await page.getByText("Nhập tin từ web và ứng dụng").click();
  await expect(page.locator(".sources a")).toHaveCount(6);
  await send("Điều chỉnh lịch học");
  const feed=page.locator(".feed");
  await feed.getByText("Thông báo (1)",{exact:true}).click();
  await feed.locator("summary").filter({hasText:"Thông báo học phần"}).click();
  await expect(feed.locator("a")).toHaveCount(3);
  const text="Giải tích I, lớp 900002, Bài tập 7, hạn 15:00 ngày 06/01/2027";
  await send(text);
  await expect(feed).toContainText("1 cần duyệt");
  await feed.getByText("Bài tập 7").click();
  await expect(page.locator("dialog a")).toHaveCount(3);
  await page.keyboard.press("Escape");
  await send(text.replace("15:00","16:00"));
  await expect(feed).toContainText("0 cần duyệt");
  await feed.getByText("Cần xác minh (2)").click();
  await expect(page.locator("article")).toHaveCount(0);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
  await page.getByRole("button",{name:"Lớp của tôi"}).click();
  await page.getByLabel("Mã lớp",{exact:true}).fill("900003");
  await page.getByRole("button",{name:"Lưu hồ sơ"}).click();
  await expect(feed).not.toContainText("Thông báo học phần");
  expect(errors).toEqual([]);
});
