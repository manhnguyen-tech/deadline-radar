import {expect,test} from "@playwright/test";

test("Quy tắc ngoại tuyến, sửa ngày, giữ nháp và đổi hồ sơ",async({page,context})=>{
  const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
  await page.goto("/");
  await page.getByLabel("Khóa",{exact:true}).fill("K70");
  await page.getByLabel("Khoa",{exact:true}).fill("Điện tử");
  await page.getByLabel("Học phần",{exact:true}).fill("Mạch điện");
  await page.getByLabel("Mã lớp",{exact:true}).fill("012347");
  await click("Lưu hồ sơ");
  await context.setOffline(true);
  const notice=page.locator("#notice"),dialog=page.locator("dialog");
  const text="Mạch điện, lớp 012347, Bài tập số 5, hạn 09:30 ngày 19/02/2027";
  await notice.fill(text.replace("19/02","31/02"));
  await click("Phân tích");
  await expect(dialog).toContainText("Cần xác minh");
  await page.keyboard.press("Escape");
  await expect(page.locator("#analyze")).toBeFocused();
  await notice.fill(text);
  await page.locator("#analyze").press("Enter");
  await expect(dialog).toContainText("Theo quy tắc");
  await expect(dialog).toContainText("09:30 · 19/02/2027");
  await dialog.getByText("Sửa đề xuất").click();
  await page.getByLabel("Hạn theo giờ Hà Nội").fill("2027-02-20T11:15");
  await page.getByLabel("Nơi thực hiện").fill("LMS");
  await click("Đóng");
  await click("Xem lại");
  await expect(dialog).toContainText("11:15");
  await click("Lưu hạn");
  await context.setOffline(false);
  await page.reload();
  await expect(page.locator("article")).toContainText("11:15");
  await expect(page.locator("article")).toContainText("LMS");
  await expect(notice).toHaveValue("");
  await notice.fill(text);
  await click("Phân tích");
  await expect(dialog).toContainText("Hai hạn mâu thuẫn");
  await click("Đóng");
  await click("Lớp của tôi");
  await page.getByLabel("Mã lớp",{exact:true}).fill("012348");
  await click("Lưu hồ sơ");
  await expect(page.locator("article")).toHaveCount(0);
  await click("Phân tích");
  await expect(dialog).toContainText("Không áp dụng");
  await click("Đóng");
  await click("Lớp của tôi");
  await page.getByLabel("Mã lớp",{exact:true}).fill("012347");
  await click("Lưu hồ sơ");
  await expect(page.locator("article")).toHaveCount(1);
});

test("Từ chối ghi không làm mất nháp",async({page})=>{
  await page.addInitScript(()=>{
    const original=Storage.prototype.setItem;
    Storage.prototype.setItem=function(k,v){
      if(k.startsWith("deadline-radar:")) throw new DOMException("Quota","QuotaExceededError");
      original.call(this,k,v);
    };
  });
  await page.goto("/");
  await page.getByText("Dùng hồ sơ mẫu").click();
  await page.getByText("Ví dụ mẫu",{exact:true}).click();
  await page.getByText("Gia hạn lớp 162345",{exact:true}).click();
  await page.locator("#analyze").click();
  await page.getByText("Cập nhật hạn",{exact:true}).click();
  await expect(page.locator("dialog")).toContainText("Chưa lưu");
  await expect(page.locator("article")).toContainText("17:00");
});

test("Không ghi đè khi một tab khác đã cập nhật",async({page,context})=>{
  await page.goto("/");
  await page.getByText("Dùng hồ sơ mẫu").click();
  await page.getByText("Ví dụ mẫu",{exact:true}).click();
  await page.getByText("Gia hạn lớp 162345",{exact:true}).click();
  await page.locator("#analyze").click();
  const second=await context.newPage();
  await second.goto("/");
  await second.getByText("Dùng hồ sơ mẫu").click();
  await second.getByText("Ví dụ mẫu",{exact:true}).click();
  await second.getByText("Đăng ký Đồ án 2",{exact:true}).click();
  await second.locator("#analyze").click();
  await second.getByText("Lưu hạn",{exact:true}).click();
  await page.getByText("Cập nhật hạn",{exact:true}).click();
  await expect(page.locator("dialog")).toContainText("Lịch đã đổi");
  await page.reload();
  await expect(page.locator("article")).toHaveCount(2);
  await expect(page.locator("article").first()).toContainText("17:00");
});

test("Đổi hồ sơ trước khi phân tích xong",async({page})=>{
  await page.goto("/");
  await page.getByLabel("Khóa",{exact:true}).fill("K70");
  await page.getByLabel("Khoa",{exact:true}).fill("Điện tử");
  await page.getByLabel("Học phần",{exact:true}).fill("Đồ án 2");
  await page.getByLabel("Mã lớp",{exact:true}).fill("162345");
  await page.getByText("Lưu hồ sơ",{exact:true}).click();
  await page.locator("#notice").fill("Đồ án 2, lớp 162345, Bài tập 1, hạn 11:00 ngày 01/03/2027");
  await page.evaluate(()=>{
    document.getElementById("analyze")!.click();
    document.getElementById("profile")!.click();
  });
  await page.getByLabel("Mã lớp",{exact:true}).fill("162346");
  await page.getByText("Lưu hồ sơ",{exact:true}).click();
  await expect(page.locator("dialog")).toHaveCount(0);
  await page.locator("#analyze").click();
  await expect(page.locator("dialog")).toContainText("Không áp dụng");
});

test("FAMI chậm hoặc sai dữ liệu không chặn tin dán, không tải cho khoa khác",async({page})=>{
  const click=(name:string)=>page.getByRole("button",{name,exact:true}).click();
  let calls=0;
  await page.route("**/api/fami",async route=>{
    calls++;
    if (calls===1) return; // Simulate a stalled server until the client's timeout.
    if (calls===2) return route.fulfill({json:{text:"Thiếu thông tin"}});
    return route.fulfill({status:502});
  });
  await page.goto("/");
  await page.getByLabel("Khóa",{exact:true}).fill("K70");
  await page.getByLabel("Khoa",{exact:true}).fill("Toán-Tin");
  await page.getByLabel("Học phần",{exact:true}).fill("Đồ án 2");
  await page.getByLabel("Mã lớp",{exact:true}).fill("012345");
  await click("Lưu hồ sơ");
  await expect(page.locator(".fami")).toContainText("Đang đọc");
  await page.locator("#notice").fill("Đồ án 2, lớp 012345, Bài tập 1, hạn 11:00 ngày 01/03/2027");
  await click("Phân tích");
  await click("Lưu hạn");
  await expect(page.locator("article")).toContainText("11:00");
  await expect(page.locator(".fami")).toContainText("Chưa đọc được",{timeout:10000});
  for(const count of [2,3]) {
    await click("Thử lại");
    await expect.poll(()=>calls).toBe(count);
    await expect(page.locator(".fami")).toContainText("Chưa đọc được");
  }
  await expect(page.locator(".feed")).toContainText("0 cần duyệt");
  await click("Lớp của tôi");
  await page.getByLabel("Khoa",{exact:true}).fill("Điện tử");
  await click("Lưu hồ sơ");
  await page.reload();
  await expect(page.locator("article")).toHaveCount(1);
  await expect(page.locator(".fami")).toHaveCount(0);
  expect(calls).toBe(3);
  await page.getByText("Ví dụ mẫu",{exact:true}).click();
  await click("Đăng ký Đồ án 2");
  await click("Phân tích");
  await expect(page.locator("dialog")).toContainText("Khác khoa");
  await expect(page.locator("dialog").getByText("Lưu hạn")).toHaveCount(0);
});
