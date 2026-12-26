# Deadline Radar

Sinh viên HUST chọn lớp, dán thông báo và kiểm tra hạn phù hợp trước khi lưu. Lịch và hồ sơ ở trình duyệt trên thiết bị này.

## Chạy cục bộ

Dùng Node 24 và npm. Chạy `npm ci`, sau đó `npm run dev`. Mở http://127.0.0.1:3000. Khi trình diễn dùng `npm run build` rồi `npm start`.

## Thử luồng mẫu

1. Chọn **Dùng hồ sơ mẫu** tại bảng **Lớp của tôi**. Chọn lớp mẫu 162345 và bấm **Đặt lại ví dụ** để có báo cáo tuần 3 hạn 17:00 ngày 06/01/2027.
2. Trong **Ví dụ mẫu**, chọn **Đăng ký Đồ án 2** rồi **Phân tích**. Mở lý do loại mốc giảng viên. Duyệt đúng hạn 15:00 ngày 10/01/2027 trên eHUST.
3. Thử **Gia hạn lớp 162345**. So sánh hai mốc trước khi xác nhận ngày 08/01. Đổi sang 162346, thử lại cùng ví dụ để thấy ngày 06/01 được giữ nguyên.
4. Về lớp 162345 và thử **Hai hạn mâu thuẫn**. Bảng yêu cầu xác minh. Đổi sang **Lịch cá nhân** khi thử xong.

## Văn bản tự nhập

Mỗi lần nhập một việc của sinh viên trong học kỳ đang chọn. Ví dụ với lớp 162345 của Đồ án 2, dán lần lượt và duyệt từng tin sau.

> Đồ án 2, lớp 162345, Bài tập số 5 trên LMS, hạn 09:30 ngày 19/02/2027

> Đồ án 2, lớp 162345, Bài tập số 5 trên LMS, gia hạn từ 09:30 ngày 19/02/2027 đến 15:00 ngày 21/02/2027

**Theo quy tắc** chỉ đọc bốn phần phân cách bằng dấu phẩy như trên. Có thể bỏ nơi thực hiện hoặc ghi trên LMS, eHUST, Teams, Outlook, Zalo. Học phần khớp theo tên, mã lớp giữ cả số 0 đầu. Giờ Hà Nội. Cần giờ và ngày tuyệt đối. Tin tự do, nhiều việc, ngày tương đối hay giới hạn nhóm nằm ngoài phạm vi. **Dữ liệu mẫu** chỉ dùng khi chọn đúng ví dụ và chưa sửa nội dung. Không tự truy cập hệ thống trường.

## Dữ liệu và kiểm tra

- Bỏ thông tin cá nhân trước khi dán. Hồ sơ, hạn đã duyệt và câu dẫn được lưu tại localStorage theo địa chỉ trang. Với tin một dòng, câu dẫn có thể là cả dòng. Bản nháp chỉ ở bộ nhớ trang. Hai lớp mẫu có vùng lưu riêng. Đặt lại chỉ tác động đến lớp mẫu đang mở.
- Sau khi mở ứng dụng, việc phân tích và duyệt không cần Internet. Để tải lại trang cần máy chủ cục bộ. Liên kết nguồn FAMI cần Internet.
- `npm test` chạy kiểm thử logic. Mở bản chạy trên cổng 3000, đặt `$env:RADAR_URL='http://127.0.0.1:3000'` trong PowerShell rồi chạy `npx playwright test` với Chrome đã cài. Nếu không đặt biến, bộ thử dùng cổng 3030.
- [Bộ ca](tests/cases.md) · [Kịch bản](DEMO.md) · [Sơ đồ CP2](output/cp2/luong.png) · [Kỹ thuật](output/cp2/ky-thuat.md)

## AI Usage

OpenAI Codex hỗ trợ lập kế hoạch, viết giao diện, bộ đọc theo quy tắc và logic đối chiếu, tạo tình huống mẫu, kiểm thử và soạn tài liệu. Bản cục bộ chưa gọi Gemini. Không gửi thông báo hay hồ sơ tới mô hình AI. Người dùng duyệt từng thay đổi.

## Pre-existing Code & Templates

- [Next.js](https://nextjs.org/), [React và React DOM](https://react.dev/) cho trang và trạng thái giao diện. [TypeScript](https://www.typescriptlang.org/) và các gói @types cho kiểm tra kiểu.
- [Lucide React](https://lucide.dev/) cho SVG và [Be Vietnam Pro qua Fontsource](https://fontsource.org/fonts/be-vietnam-pro) cho chữ cục bộ. [Playwright Test](https://playwright.dev/) cho kiểm thử trên Chrome.
- Tự viết luồng xử lý, không dùng template sản phẩm. Phiên bản ghi trong package-lock.json.
- [FAMI kỳ 2026.2](https://fami.hust.edu.vn/thong-bao-sinh-vien/2026-2-trien-khai-cong-tac-dang-ky-nguyen-vong-thuc-hien-cac-hoc-phan-do-an-thuc-tap-ky-2026-2/) là nguồn cho bản rút gọn có hai câu trích về đăng ký và duyệt. Mã lớp, hồ sơ, báo cáo và gia hạn là giả lập.
