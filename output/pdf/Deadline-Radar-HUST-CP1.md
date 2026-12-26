# Deadline Radar

MiniHack 2026 · CP1 · Đội Damn · HUST

**Tắt thông báo nhóm, vẫn nắm đúng hạn.**

## 1. Vấn đề

Một tin đổi hạn có thể trôi giữa hàng loạt tin nhắn nhóm. Bật thông báo thì việc học liên tục bị ngắt quãng. Tắt đi, sinh viên lại phải lục từng cuộc trò chuyện, hộp thư và trang khoa để tìm tin mới.

## 2. Người dùng mục tiêu

Nhóm tập trung vào sinh viên Đồ án 2 của Khoa Toán - Tin, Đại học Bách khoa Hà Nội (HUST), muốn tắt thông báo nhóm lớp mà vẫn theo dõi được hạn đăng ký và nộp báo cáo.

## 3. Vì sao dễ lỡ hạn?

Sinh viên Đồ án 2 phải đăng ký nguyện vọng trước 15:00 ngày 10/01/2027. Nếu nhầm với hạn giảng viên duyệt lúc 15:00 ngày 12/01/2027, sinh viên sẽ trễ hai ngày.

## 4. Giải pháp đề xuất

Sinh viên khai báo lớp một lần. Khi mở Deadline Radar, họ xem một bản tin học tập cá nhân mà không cần bật lại thông báo nhóm. Radar dự kiến lấy tin công khai từ FAMI và đọc tin từ Teams, Outlook khi được cấp quyền. Với Messenger, sinh viên chọn và dán đoạn chat cần lọc.

## 5. Tính năng cốt lõi

**Lọc tin để tìm đúng hạn của từng lớp.** Radar bỏ qua trò chuyện ngoài lề, đối chiếu vai trò, học phần và mã lớp rồi hiện việc cần làm kèm nguồn và câu gốc. Khi có gia hạn, sinh viên so sánh hạn cũ với hạn mới và xác nhận để cập nhật lịch. Tin mâu thuẫn hoặc khác lớp không làm đổi lịch.

## 6. Trước và sau khi dùng Deadline Radar

**Trước · Tự đối chiếu 3 mốc**
Sinh viên đọc lại thông báo để tách hạn đăng ký (10/01), hạn giảng viên duyệt (12/01) và hạn đăng ký thực tập (25/03).

**Sau · Duyệt 1 hạn trong bản tin**
Sinh viên Đồ án 2 kiểm tra câu gốc rồi lưu hạn đăng ký nguyện vọng trên eHUST trước 15:00 ngày 10/01/2027.

Ví dụ FAMI kỳ 2026.2 dùng các mốc trích sẵn. Bản tin là mục tiêu thiết kế. Nhóm chưa đo thời gian tiết kiệm.

## 7. Công nghệ, AI và nguồn dữ liệu

Web dùng Next.js, React và TypeScript, lưu hồ sơ và lịch trên trình duyệt. Bản thử nghiệm đọc từng tin theo mẫu, dùng thông báo FAMI công khai và dữ liệu lớp tự tạo. Chưa đồng bộ trực tiếp các nguồn.

Codex hỗ trợ phát triển. Nhóm dự kiến dùng Microsoft Graph cho Teams và Outlook, dùng Gemini để trích hạn từ văn bản đã bỏ thông tin cá nhân. Đề xuất AI sẽ có nhãn và cần sinh viên duyệt.

Nguồn [Khoa Toán - Tin, HUST · Thông báo đăng ký đồ án và thực tập kỳ 2026.2](https://fami.hust.edu.vn/thong-bao-sinh-vien/2026-2-trien-khai-cong-tac-dang-ky-nguyen-vong-thuc-hien-cac-hoc-phan-do-an-thuc-tap-ky-2026-2/)
