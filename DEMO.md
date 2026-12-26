# Deadline Radar · Demo HUST

Mở bản cục bộ. Hồ sơ mới cần điền khoa, hồ sơ mẫu đã có sẵn khoa. Chọn **Lớp của tôi → Dùng hồ sơ mẫu**. Chọn lần lượt 162346 và 162345, bấm **Đặt lại ví dụ** cho từng lớp. Giữ 162345. Nút này chỉ đặt lại lớp mẫu đang mở. Không cần mạng ngoài. Thông báo FAMI đã rút gọn, có câu trích. Hai lớp, bài tập và tin gia hạn là tự tạo. **Dữ liệu mẫu** dùng kết quả trích xuất soạn sẵn, đối chiếu và lưu chạy thật trên máy. Chưa tích hợp Gemini.

## 5 phút trình bày dự kiến

| Mốc | Lời nói | Thao tác | Nếu lỗi |
|---|---|---|---|
| 0:00–0:30 | Một sinh viên Đồ án 2 ở Bách khoa mở thông báo của Khoa Toán - Tin. Cả ngày 10 và 12 tháng 1 đều có mốc 15 giờ. Nếu lấy ngày cuối cùng, bạn ấy có kịp đăng ký không? | Ví dụ mẫu → Đăng ký Đồ án 2. Chỉ hai dòng trong ô. | Đọc hai mốc từ PDF CP1. |
| 0:30–0:50 | Deadline Radar dùng học phần và mã lớp để tìm hạn của bạn. Bạn xem căn cứ rồi quyết định có lưu vào lịch hay không. | Chỉ lớp mẫu 162345 và lịch có sẵn báo cáo. | Nêu hồ sơ giả lập. |
| 0:50–1:45 | Đây là bản rút gọn có kết quả trích sẵn. Việc sinh viên cần làm là đăng ký nguyện vọng giảng viên hướng dẫn trên eHUST trước 15 giờ ngày 10 tháng 1. Mốc 12 tháng 1 là của giảng viên, còn mốc tháng 3 thuộc thực tập. | Phân tích → chỉ Câu gốc → mở 2 mốc bị loại → Lưu hạn. | Nếu trùng, chỉ việc đã lưu. Nếu lỗi lưu, chỉ đề xuất và nói rõ chưa ghi được. |
| 1:45–2:45 | Tin lớp sau đây là giả lập. Hạn báo cáo tuần 3 đang là 17 giờ ngày 6. Chỉ lớp 162345 được lùi đến 20 giờ ngày 8. Trước khi tôi bấm, lịch vẫn ghi ngày 6. | Ví dụ mẫu → Gia hạn lớp 162345 → Phân tích → so sánh → Cập nhật hạn. Đổi 162346, phân tích cùng ví dụ, chỉ hạn cũ. Quay lại → 162345. | Nếu đã gia hạn, đặt lại đúng lớp mẫu và chạy lại. |
| 2:45–3:25 | Một tin khác ghi ngày 7. Không có câu nào xác nhận thay thế hạn cũ nên cần hỏi lại lớp. | Hai hạn mâu thuẫn → Phân tích → chỉ hai căn cứ, Bỏ qua. Hạn vẫn là ngày 8. | Nếu nhầm hồ sơ, chọn lại 162345. |
| 3:25–4:10 | Khi đọc tay, tôi phải nhớ ai duyệt và tìm lại tin trước. Radar đặt câu gốc cạnh hạn đã lưu. Thử một tin mới, ứng dụng đọc theo quy tắc ngay trên máy. Câu này có một việc, một lớp và hạn tuyệt đối. Nhóm dùng Codex để phát triển, chưa dùng Gemini trong bản này. | Dán câu Bài tập số 5 ngày 19/02 trong README ở lớp 162345. Phân tích, chỉ nhãn Theo quy tắc và Bỏ qua. | Mở [sơ đồ CP2](output/cp2/luong.png) nếu trình duyệt gặp sự cố. Nói rõ đây là ảnh luồng mẫu. |
| 4:10–4:40 | Trên cùng một tin, ta thấy hai lớp giữ hai hạn khác nhau. Chúng tôi chưa đo thời gian tiết kiệm. Bước tiếp theo là thử thêm cách viết với sinh viên và đối chiếu với cách đọc tay. | Chỉ hai hồ sơ. | Nêu giới hạn, không suy rộng. |
| 4:40–5:00 | Quay lại câu hỏi đầu, sinh viên phải đăng ký trước 15 giờ ngày 10. Ngày 12 là lúc giảng viên hoàn tất duyệt. Xin mời câu hỏi từ ban giám khảo. | Dừng đúng 5:00, rút ngắn câu đầu nếu chậm. | Kết bằng lời. |

## 5:00–7:00 · Hỏi đáp riêng

- **A · Có thay lịch tự động?** Chỉ nút xác nhận mới ghi. Chỉ thao tác Esc và Xem lại.
- **B · Vì sao lớp kia không đổi?** Mã lớp là điều kiện bắt buộc của tin gia hạn. Chỉ lý do loại ở 162346 và mô tả việc so khớp hạn cũ.
- **B · AI làm gì?** Codex hỗ trợ viết mã. Chỉ hai nhãn Dữ liệu mẫu và Theo quy tắc. Bộ đọc cục bộ chỉ hỗ trợ câu có cấu trúc như trong README. Không có API đang chạy.
- **C · Dữ liệu và tác động?** Hồ sơ cục bộ, lớp tự tạo, [nguồn FAMI trong README](README.md). Mở [bộ ca và cách đo](tests/cases.md). Chưa có số đo người dùng.

Kết thúc pitch thực tế **chưa đo**. Diễn tập hỏi đáp **chưa đo**. Đọc thành tiếng cùng thao tác thật, đo riêng hai phần, thử HDMI và quay video dự phòng 1–2 phút.
