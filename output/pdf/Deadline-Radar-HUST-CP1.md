# Deadline Radar

MINIHACK 2026     /     SYNAPSE 7  
CP1     /     ĐỀ XUẤT Ý TƯỞNG

**Hạn nào áp dụng cho mình?**

## 1. Vấn đề

Một thông báo có thể ghi cả hạn sinh viên đăng ký lẫn hạn giảng viên duyệt. Khi có tin gia hạn riêng cho một lớp, sinh viên phải đọc lại các thông báo để tìm đúng hạn của mình.

## 2. Sinh viên mục tiêu

Ứng dụng dành cho sinh viên Đại học Bách khoa Hà Nội (HUST) học nhiều lớp cùng kỳ. Nhóm tập trung trước vào sinh viên Khoa Toán - Tin đang đăng ký Đồ án 2.

**Ví dụ từ thông báo FAMI kỳ 2026.2**

- **15:00 ngày 10/01/2027** Hạn sinh viên Đồ án 2 đăng ký nguyện vọng giảng viên hướng dẫn trên eHUST.
- **15:00 ngày 12/01/2027** Hạn giảng viên duyệt nguyện vọng. Ứng dụng loại mốc này khỏi lịch sinh viên.

## 3. Giải pháp

Sinh viên nhập khóa, khoa, học phần và mã lớp một lần. Sau đó, họ dán thông báo từ eHUST, FAMI Số hóa, LMS, Teams, Outlook hoặc Zalo. Ứng dụng hiển thị việc cần làm, hạn áp dụng, nơi thực hiện và câu gốc để sinh viên kiểm tra.

## 4. Tính năng cốt lõi

Deadline Radar đối chiếu thông báo mới với hạn đã lưu theo từng công việc và mã lớp. Nếu chỉ một lớp được gia hạn, sinh viên lớp đó thấy hạn cũ và hạn mới cạnh nhau. Các lớp khác giữ nguyên lịch. Nếu hai nguồn mâu thuẫn, ứng dụng giữ hạn cũ và yêu cầu xác minh.

## 5. Công nghệ dự kiến

Nhóm xây dựng một trang web bằng Next.js và TypeScript. Trình duyệt lưu hồ sơ và các hạn đã duyệt. Việc dùng văn bản dán vào giúp nhóm tránh phụ thuộc vào quyền truy cập hệ thống trường.

## 6. Cách dùng AI

Nhóm dự kiến dùng Gemini API để trích xuất việc cần làm, đối tượng, hạn, nơi thực hiện và câu gốc. Ứng dụng kiểm tra mã lớp, gắn nhãn AI cho từng đề xuất và cho phép sinh viên sửa hoặc bỏ qua. Chỉ những thay đổi đã xác nhận mới được lưu.

## 7. Nguồn dữ liệu

Nhóm dùng thông báo công khai của HUST và hội thoại tự tạo, không dùng dữ liệu cá nhân thật hay huấn luyện mô hình riêng. Với cùng một bộ thông báo, nhóm sẽ đo thời gian tìm đúng hạn và số lần chọn nhầm lớp khi đọc thủ công và khi dùng ứng dụng.

## Kế hoạch trong 7 giờ

- **08:30 - 10:00** Chốt tình huống và nộp đề xuất CP1.
- **10:00 - 12:30** Hoàn thiện luồng chính và nộp sơ đồ CP2.
- **12:30 - 14:06** Kiểm thử gia hạn riêng, tin trùng và sai mã lớp.
- **14:06 - 15:30** Sửa lỗi, tập demo và kiểm tra bản nộp CP3.

Nguồn [Thông báo đăng ký đồ án và thực tập kỳ 2026.2 của Khoa Toán - Tin, HUST](https://fami.hust.edu.vn/thong-bao-sinh-vien/2026-2-trien-khai-cong-tac-dang-ky-nguyen-vong-thuc-hien-cac-hoc-phan-do-an-thuc-tap-ky-2026-2/)
