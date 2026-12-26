# Deadline Radar

MiniHack 2026 · CP1 · Đội Damn · HUST

**Hạn nào áp dụng cho mình?**

## 1. Vấn đề

Một thông báo của khoa có thể gộp hạn đăng ký, hạn duyệt và hạn của học phần khác. Mỗi lần có tin mới, sinh viên lại phải tìm đúng dòng, kiểm tra lớp rồi chép hạn vào lịch.

## 2. Người dùng mục tiêu

Nhóm tập trung vào sinh viên Khoa Toán - Tin, Đại học Bách khoa Hà Nội (HUST), đang học Đồ án 2 và cần đăng ký nguyện vọng giảng viên hướng dẫn trên eHUST.

## 3. Vì sao dễ lỡ hạn?

Cả hai mốc của Đồ án 2 đều rơi vào 15 giờ. Nếu đợi đến 15:00 ngày 12/01/2027 để đăng ký, sinh viên sẽ trễ hai ngày vì đó là hạn giảng viên duyệt. Hạn của sinh viên là 15:00 ngày 10/01/2027.

## 4. Giải pháp đề xuất

Sinh viên khai báo học phần và mã lớp một lần, sau đó dán thông báo theo mẫu. Deadline Radar hiển thị việc cần làm, nơi thực hiện và thời hạn ngay cạnh câu gốc để sinh viên kiểm tra.

## 5. Tính năng cốt lõi

**Lưu đúng hạn cho lớp của mình.** Ứng dụng lọc theo vai trò, học phần và mã lớp rồi so với lịch hiện có. Khi lớp được gia hạn, sinh viên xem hạn cũ và mới cạnh nhau, sau đó xác nhận để cập nhật. Nếu tin khác lớp hoặc hai hạn mâu thuẫn, lịch giữ nguyên.

## 6. Trước và sau khi dùng Deadline Radar

**Trước · Tự đối chiếu 3 mốc**
Sinh viên phải phân biệt hạn đăng ký (10/01), hạn giảng viên duyệt (12/01) và hạn đăng ký thực tập (25/03).

**Sau · Chỉ duyệt 1 hạn**
Sinh viên Đồ án 2 kiểm tra câu gốc rồi lưu hạn đăng ký nguyện vọng trên eHUST trước 15:00 ngày 10/01/2027.

So sánh trên cùng ví dụ FAMI kỳ 2026.2, với các mốc đã trích sẵn. Nhóm chưa đo thời gian tiết kiệm.

## 7. Công nghệ, AI và nguồn dữ liệu

Website dùng Next.js, React và TypeScript. Trình duyệt lưu hồ sơ và lịch, xử lý tin theo quy tắc. Nhóm dùng thông báo công khai của FAMI, còn hồ sơ, mã lớp và tin gia hạn do nhóm tự tạo.

Codex hỗ trợ phát triển. Gemini chưa tích hợp. Nhóm dự kiến dùng Gemini để trích hạn từ văn bản tự do, gắn nhãn AI và chỉ lưu khi sinh viên duyệt.

Nguồn [Khoa Toán - Tin, HUST · Thông báo đăng ký đồ án và thực tập kỳ 2026.2](https://fami.hust.edu.vn/thong-bao-sinh-vien/2026-2-trien-khai-cong-tac-dang-ky-nguyen-vong-thuc-hien-cac-hoc-phan-do-an-thuc-tap-ky-2026-2/)
