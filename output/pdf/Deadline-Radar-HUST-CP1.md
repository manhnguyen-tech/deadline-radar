# Deadline Radar

MiniHack 2026 · CP1 · Đội Damn · HUST

**Tắt thông báo nhóm, vẫn nắm tin quan trọng.**

## 1. Vấn đề

Một tin đổi hạn có thể trôi giữa hàng loạt tin nhắn nhóm. Bật thông báo thì việc học liên tục bị ngắt quãng. Tắt đi, sinh viên lại phải lục từng cuộc trò chuyện, hộp thư và trang khoa để tìm tin mới.

## 2. Người dùng mục tiêu

Deadline Radar dành cho sinh viên Đại học Bách khoa Hà Nội (HUST) ở mọi ngành và khóa học, giúp họ theo dõi hạn đăng ký, nộp bài và các thay đổi của từng lớp dù đã tắt thông báo nhóm.

## 3. Vì sao dễ lỡ hạn?

Cùng một học phần có thể có nhiều lớp với hạn nộp khác nhau. Nếu chỉ một lớp được gia hạn, sinh viên lớp khác có thể đọc nhầm tin, nghĩ mình còn thời gian và nộp bài muộn.

## 4. Giải pháp đề xuất

Với Deadline Radar, sinh viên có thể yên tâm tắt thông báo nhóm mà vẫn theo dõi được tin quan trọng, không phải lần lượt kiểm tra từng nền tảng. Sau khi khai báo học phần và mã lớp một lần, sinh viên chỉ cần mở bản tin của lớp để xem những việc cần làm.

## 5. Tính năng cốt lõi

**Tổng hợp các hạn cần duyệt vào một bản tin theo lớp.** Radar tách tin ngoài lề sang một bảng riêng để sinh viên có thể xem lại. Bản tin chính chỉ hiện việc liên quan, kèm câu gốc và nguồn. Radar đối chiếu từng hạn với lịch để sinh viên so sánh hạn cũ và mới trước khi duyệt gia hạn. Tin khác lớp hoặc mâu thuẫn không làm đổi lịch.

## 6. Trước và sau · Ví dụ đăng ký Đồ án 2

**Trước · Tự đối chiếu 3 mốc**
Sinh viên đọc lại thông báo để tách hạn đăng ký (10/01), hạn giảng viên duyệt (12/01) và hạn đăng ký thực tập (25/03).

**Sau · Duyệt 1 hạn trong bản tin**
Sinh viên Đồ án 2 kiểm tra câu gốc rồi lưu hạn đăng ký nguyện vọng trên eHUST trước 15:00 ngày 10/01/2027.

Ví dụ FAMI kỳ 2026.2 dùng các mốc trích sẵn. Bản tin là mục tiêu thiết kế. Nhóm chưa đo thời gian tiết kiệm.

## 7. Công nghệ, AI và nguồn dữ liệu

Web dùng Next.js, React và TypeScript, lưu hồ sơ và lịch trên trình duyệt. Nhóm dự kiến lấy tin công khai từ FAMI, kết nối Teams và Outlook qua Microsoft Graph khi được cấp quyền và lọc đoạn chat Messenger do sinh viên chọn dán.

Bản thử nghiệm đọc từng tin theo mẫu, dùng dữ liệu FAMI và tình huống lớp tự tạo, chưa đồng bộ trực tiếp. Codex hỗ trợ phát triển. Nhóm dự kiến dùng Gemini để trích hạn từ tin đã bỏ thông tin cá nhân. Đề xuất AI sẽ có nhãn và cần sinh viên duyệt.

Nguồn [Khoa Toán - Tin, HUST · Thông báo đăng ký đồ án và thực tập kỳ 2026.2](https://fami.hust.edu.vn/thong-bao-sinh-vien/2026-2-trien-khai-cong-tac-dang-ky-nguyen-vong-thuc-hien-cac-hoc-phan-do-an-thuc-tap-ky-2026-2/)
