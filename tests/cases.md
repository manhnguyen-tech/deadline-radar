# Đáp án trước khi thử

Dùng [10 ca trong kế hoạch](../plans/deadline-radar.md#bộ-kiểm-thử-và-phép-đo). Hai hồ sơ mẫu riêng, cùng Đồ án 2, kỳ 2026.2.

- 162345 và 162346 đều có Báo cáo tuần 3 trên LMS lúc 17:00 ngày 06/01/2027. Chỉ 162345 được đổi sang 20:00 ngày 08/01/2027. Tin 07/01 không có căn cứ thay thế.
- Cả hai được đăng ký nguyện vọng trên eHUST trước 15:00 ngày 10/01/2027. Bỏ mốc 12/01 của giảng viên và 25/03 của thực tập. Hồ sơ chỉ có Đồ án 1 không được đề xuất.
- Ngoài mẫu, dùng “Đồ án 2, lớp 162346, Bài tập số 5, hạn 09:30 ngày 19/02/2027”. Chỉ 162346 được tạo việc, không đổi báo cáo tuần 3. Thay 19 bằng 31 phải chặn.

## Đoạn chat tự tạo, dán một lần

~~~text
Có ai nhặt được bút ở phòng học không?
Đồ án 2, chỉ lớp 162345, Báo cáo tuần 3 trên LMS, gia hạn từ 17:00 ngày 06/01/2027 đến 20:00 ngày 08/01/2027.
Hạn nộp bài tập số 5 dời sang tối mai nhé.
~~~

Lớp 162345 có 1 gia hạn cần duyệt, 1 tin cần xác minh và 1 tin ngoài lề. Lớp 162346 không có việc cần duyệt, có 1 tin không áp dụng. Không suy ra giờ cho “tối mai”. Lặp dòng thứ hai chỉ tạo một đề xuất. Thêm dòng giống dòng thứ hai nhưng đổi 20:00 thành 21:00 thì chặn cả hai, giữ lịch ban đầu.

Đo nội bộ khi có người thử. Bấm giờ từ khi thấy tin đến khi ghi đúng việc, lớp, hạn, nơi. Đo thiết lập riêng, đổi thứ tự thủ công và dùng ứng dụng, ghi cả ca sai hoặc bỏ trống.

## Lịch thi FAMI Số hóa

[Bộ mẫu](../fixtures/sohoa.ts) giữ giờ và tên học phần từ [Lịch thi](https://fami.hust.edu.vn/sohoa/lich-thi) ngày 26/12/2026, dùng mã lớp học và lớp thi tự tạo. Cố định thời gian kiểm thử tại ngày này. Hồ sơ 2026.1 có MI1111E và MI1141E.

- Trong 4 dòng, loại 2 lịch tháng 11. Giải tích I lúc 09:30 ngày 16/01/2027 tại D9-305 và Đại số lúc 09:30 ngày 21/01/2027 tại D9-401 chờ duyệt. Nhập lại sau khi lưu không tạo thêm mục.
- Thử cả bảng thiếu phòng và bảng trống đợt thi. Sai kỳ, sai mã, tên trùng không có mã, ngày sai hoặc kíp thiếu giờ đều không được tự gán. Hồ sơ mẫu không nhận dữ liệu tài khoản.
- Chạy `node tests/teams.mjs` với Radar cổng 3000 để kiểm tra tiện ích bằng bảng mô phỏng. Ảnh kết quả lưu tại `.checks/fami-portal.png`. Trình duyệt thử cấp quyền cho các trang mô phỏng trong bản sao tạm. Bản cài dùng quyền tạm thời khi bấm biểu tượng.

## Thông báo từ bảy nguồn

- Chạy `npm test` để kiểm tra cùng bài qua ba nguồn web, giữ ngày khác, loại liên kết sai và chặn xung đột nơi nộp. Kiểm tra trích đoạn và toàn văn theo hai thứ tự.
- Chạy `npx playwright test` để kiểm tra hai kích thước màn hình, mở đủ ba nguồn trong bảng duyệt, không tự ghi hạn và xóa tin phiên khi đổi hồ sơ.
- Chạy `node tests/teams.mjs` để thử tiện ích với các tab giả lập. Đặt `RADAR_URL=http://127.0.0.1:3030` nếu dùng cổng 3030. Nhập lại tin chính xác, nhập riêng phần bôi đen trên Outlook, nhận tin mới trên Messenger rồi đổi nhóm để kiểm tra ngắt kết nối. Các thử nghiệm dùng nội dung tự tạo.
