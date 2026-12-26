# Deadline Radar

Sinh viên HUST chọn lớp, dán thông báo và kiểm tra hạn phù hợp trước khi lưu. Lịch và hồ sơ ở trình duyệt trên thiết bị này.

## Chạy cục bộ

Dùng Node 24 và npm. Chạy `npm ci`, sau đó `npm run dev`. Mở http://127.0.0.1:3000. Khi trình diễn dùng `npm run build` rồi `npm start`.

## Thử luồng mẫu

1. Chọn **Dùng hồ sơ mẫu** tại bảng **Lớp của tôi**. Chọn lớp mẫu 162345 và bấm **Đặt lại ví dụ** để có báo cáo tuần 3 hạn 17:00 ngày 06/01/2027.
2. Dán cả ba dòng dưới đây vào **Dán thông báo**, chọn **Phân tích**. Mở **Ngoài lề** để xem tin tìm bút. “Tối mai” nằm trong **Cần xác minh**, không tự đổi thành ngày giờ.

~~~text
Có ai nhặt được bút ở phòng học không?
Đồ án 2, chỉ lớp 162345, Báo cáo tuần 3 trên LMS, gia hạn từ 17:00 ngày 06/01/2027 đến 20:00 ngày 08/01/2027.
Hạn nộp bài tập số 5 dời sang tối mai nhé.
~~~

3. Chọn **Báo cáo tuần 3** trong bản tin. So sánh hai hạn, xem câu gốc và bấm **Cập nhật hạn**. Lịch còn đúng một việc, hạn mới 20:00 ngày 08/01/2027. Tải lại rồi mở **Nguồn** trong lịch để kiểm tra. Chuyển lớp 162346 và dán lại đoạn trên. Xem **Không áp dụng** và hạn 06/01.
4. Trở về 162345. Trong **Ví dụ mẫu**, thử **Hai hạn mâu thuẫn** rồi **Phân tích**. Bỏ qua để giữ lịch. Thử **Đăng ký Đồ án 2**, mở **2 mốc bị loại** và kiểm tra hạn sinh viên 15:00 ngày 10/01/2027 trên eHUST. Các ví dụ chọn sẵn có nhãn **Dữ liệu mẫu**.

## Văn bản tự nhập

Mỗi dòng một tin, tối đa 6.000 ký tự mỗi lượt, bỏ qua dòng trắng. Lần phân tích mới thay phần tin dán trước đó. Nếu chỉ có một tin, ứng dụng mở bảng kiểm tra ngay. Với nhiều tin, chọn từng việc trong bản tin để duyệt. Esc giữ bản sửa trong phiên. Đổi đầu vào hoặc hồ sơ sẽ tính lại từ đầu. Ví dụ thêm việc cho lớp 162345, sau đó dán riêng tin gia hạn.

> Đồ án 2, lớp 162345, Bài tập số 5 trên LMS, hạn 09:30 ngày 19/02/2027

> Đồ án 2, lớp 162345, Bài tập số 5 trên LMS, gia hạn từ 09:30 ngày 19/02/2027 đến 15:00 ngày 21/02/2027

**Theo quy tắc** chỉ đọc bốn phần phân cách bằng dấu phẩy như trên. Có thể bỏ nơi thực hiện hoặc ghi trên LMS, eHUST, Teams, Outlook, Zalo. Học phần khớp theo tên, mã lớp giữ cả số 0 đầu. Giờ Hà Nội. Cần giờ và ngày tuyệt đối. Chưa hỗ trợ nhiều việc trong một dòng, mốc tương đối và điều kiện nhóm. Với tin tự do, dấu hiệu về hạn chỉ giúp phân loại sơ bộ. Kiểm tra lại cả mục ngoài lề. **Dữ liệu mẫu** chỉ dùng khi chọn đúng ví dụ và chưa sửa nội dung. Không đăng nhập hệ thống trường. Messenger cần dán thủ công, Teams và Outlook chưa kết nối.

## Nguồn FAMI

Hồ sơ **cá nhân** khoa Toán - Tin, kỳ 2026.2 có Đồ án 2 hoặc Thực tập kỹ thuật sẽ thử đọc một bài đăng ký nguyện vọng khi mở bản tin. Máy chủ kiểm tra [danh sách công khai](https://fami.hust.edu.vn/thong-bao-sinh-vien/) và chỉ tải bài 2026.2 đã chọn, bỏ dòng liên hệ. Không gửi hồ sơ, tin dán hoặc lịch. Trình duyệt đọc mốc theo cấu trúc bài, kèm ngày đăng, liên kết và câu gốc. Chỉ hỗ trợ hai học phần trên trong bài này.

Nếu mạng lỗi, quá 8 giây, không còn bài trong danh sách hoặc không xác minh được cấu trúc, chọn **Thử lại** hoặc **Ví dụ mẫu → Đăng ký Đồ án 2**. Ví dụ dùng kết quả soạn sẵn có nhãn và hiển thị riêng thay cho bài trực tiếp. Hai lớp mẫu không gọi FAMI.

## Dữ liệu và kiểm tra

- Bỏ thông tin cá nhân trước khi dán. Hồ sơ, hạn đã duyệt và câu dẫn được lưu tại localStorage theo địa chỉ trang. Với tin một dòng, câu dẫn có thể là cả dòng. Bản nháp chỉ ở bộ nhớ trang. Hai lớp mẫu có vùng lưu riêng. Đặt lại chỉ tác động đến lớp mẫu đang mở.
- Sau khi mở ứng dụng, việc phân tích và duyệt không cần Internet. Để tải lại trang cần máy chủ cục bộ. Liên kết nguồn FAMI cần Internet.
- `npm test` chạy kiểm thử logic. Mở bản chạy trên cổng 3000, đặt `$env:RADAR_URL='http://127.0.0.1:3000'` trong PowerShell rồi chạy `npx playwright test` với Chrome đã cài. Nếu không đặt biến, bộ thử dùng cổng 3030.
- [Bộ ca](tests/cases.md) · [Kịch bản](DEMO.md) · [Sơ đồ CP2](output/cp2/luong.png) · [Kỹ thuật](output/cp2/ky-thuat.md)

## AI Usage

OpenAI Codex hỗ trợ lập kế hoạch, viết giao diện bản tin, đường đọc FAMI công khai, bộ đọc nhiều dòng theo quy tắc và logic đối chiếu xung đột, tạo tình huống mẫu, kiểm thử và soạn tài liệu. Bản cục bộ chưa gọi Gemini. Không gửi thông báo hay hồ sơ tới mô hình AI. Người dùng duyệt từng thay đổi.

## Pre-existing Code & Templates

- [Next.js](https://nextjs.org/), [React và React DOM](https://react.dev/) cho trang và trạng thái giao diện. [TypeScript](https://www.typescriptlang.org/) và các gói @types cho kiểm tra kiểu.
- [Lucide React](https://lucide.dev/) cho SVG và [Be Vietnam Pro qua Fontsource](https://fontsource.org/fonts/be-vietnam-pro) cho chữ cục bộ. [Playwright Test](https://playwright.dev/) cho kiểm thử trên Chrome.
- Tự viết luồng xử lý, không dùng template sản phẩm. Phiên bản ghi trong package-lock.json.
- [FAMI kỳ 2026.2](https://fami.hust.edu.vn/thong-bao-sinh-vien/2026-2-trien-khai-cong-tac-dang-ky-nguyen-vong-thuc-hien-cac-hoc-phan-do-an-thuc-tap-ky-2026-2/) là bài công khai được đọc trực tiếp và là nguồn cho bản rút gọn có hai câu trích về đăng ký và duyệt. Mã lớp, hồ sơ, báo cáo và gia hạn là giả lập.
