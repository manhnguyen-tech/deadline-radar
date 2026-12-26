# Deadline Radar cho HUST — Kế hoạch triển khai từ CP1 đến CP2

**Ngày 26/12/2026, giờ Hà Nội.** Đội xác nhận đã nộp CP1. Đội đã duyệt kế hoạch, hoàn thiện luồng chính trước, sau đó duyệt ngoại lệ tích hợp Gemini sau 14:06. **CP2 lúc 11:00** theo [form BTC](https://docs.google.com/forms/d/e/1FAIpQLSdXCo_jQFJqyTowKyflAfaRDIhWmGWPfIsc-Ko0aY2uQf8QFA/viewform). Dừng thêm tính năng lúc 14:06, CP3 trước 15:30.

Đọc [quy tắc dự án](../AGENTS.md), [CP1 chốt ở 9e26a01](../output/pdf/Deadline-Radar-HUST-CP1.md), [README](../README.md) và [DEMO](../DEMO.md). Khi tiếp tục, kiểm tra giờ, Git và ô chưa xong ở mục 6. Giữ nguyên các mốc nộp nếu bắt đầu muộn.

## 1. Mục tiêu và điều kiện hoàn thành

**Tắt thông báo nhóm, vẫn nắm tin quan trọng.** Sinh viên Đại học Bách khoa Hà Nội ở mọi ngành và khóa học khai báo lớp một lần, mở bản tin, kiểm tra những hạn thực sự liên quan rồi duyệt vào lịch. Đồ án 2 là tình huống minh họa. Không mặc định mọi người học ở Khoa Toán - Tin.

| Phần cần chứng minh | Điều kiện đạt trước khi gọi là đã chạy |
|---|---|
| Đỡ phải đọc lại cả nhóm | Một lần dán nhiều tin cho ra bản tin đúng lớp. Có thể xem lại tin ngoài lề ở bảng riêng mà không làm đổi lịch. Câu có dấu hiệu về hạn nhưng chưa đủ căn cứ phải được đánh dấu cần xác minh. |
| Có căn cứ để quyết định | Mỗi việc cho biết nguồn, câu gốc, lớp hoặc phạm vi học phần, hạn và nơi thực hiện nếu biết. Phân biệt nguồn tin với nơi nộp bài. Không xem mốc của giảng viên là việc của sinh viên. |
| Cập nhật an toàn | Hiện hạn cũ và mới cạnh nhau. Chỉ ghi khi người dùng xác nhận. Dán lại, đóng bảng, bỏ qua, nhầm lớp, xung đột hay lỗi lưu đều không được đổi lịch ngoài ý muốn. Tải lại vẫn đúng một việc. |
| Phạm vi toàn HUST | Tạo hồ sơ mới với khoa, học phần tự nhập ngoài danh sách gợi ý. Lọc được tin đúng mã lớp đó. Mẫu FAMI không tự động áp cho các khoa khác. |
| Hồ sơ CP2 | Người ngoài đội xem sơ đồ có thể đi từ hồ sơ đến kết quả trên lịch, nhận ra đâu là dữ liệu mẫu, đâu là tin dán và đâu là kết nối đã kiểm chứng. Kiểm tra chi tiết ở mục 6. |

**Giới hạn của bản thử nghiệm.** Bản tin chỉ bao gồm dữ liệu đã nhận. Tiện ích chỉ đọc tab người dùng chọn. Có thể dán tin khi trang thay đổi hoặc thiếu quyền. Không hứa cập nhật khi đóng trang hay bao phủ mọi nhóm.

## 2. Vị trí trong demo và tiêu chí chấm

| Mốc | Một luồng xuyên suốt | Tiêu chí |
|---|---|---|
| 0:00–0:30 | Một sinh viên HUST tắt thông báo để học. Giữa các tin nhắn có một lần đổi hạn, liệu lớp mình có được gia hạn? | Đúng vấn đề 25% |
| 0:30–0:50 | Giới thiệu bản tin theo lớp, cho thấy lịch cũ và phạm vi nguồn thực sự có. | Truyền đạt 10% |
| 0:50–1:40 | Dùng hồ sơ đã khai báo, dán cùng đoạn chat tự tạo ở mục 5. Chỉ một việc cần duyệt, mở bảng tin ngoài lề rồi quay lại. | Chức năng 30%, dễ dùng 15% |
| 1:40–2:40 | Xem câu gốc, so sánh hai hạn, duyệt và chỉ dòng lịch đã đổi. Thử cùng tin với lớp bên cạnh. | Chức năng, sáng tạo 15% |
| 2:40–3:25 | Tin mâu thuẫn giữ nguyên lịch. Trên ví dụ FAMI đã gắn nhãn, chỉ vì sao 3 mốc còn 1 hạn đăng ký. | Công nghệ có trách nhiệm 5% |
| 3:25–4:10 | Đối chiếu cách đọc tay với bản tin trên cùng dữ liệu. Nêu phần tự xử lý, phần phải dán và công cụ AI thực sự dùng. | Đúng vấn đề, sáng tạo |
| 4:10–5:00 | Nêu kết quả đo hoặc giới hạn chưa đo, bước tiếp theo. Dành 20 giây cuối kết và mời hỏi đáp. | Truyền đạt |
| 5:00–7:00 | Trả lời bằng màn hình nguồn, lý do loại tin, đối chiếu hai lớp và cách bảo vệ dữ liệu. | Hỏi đáp riêng |

Thời lượng dự kiến, **chưa đo**. Khi thay đổi luồng, cập nhật [DEMO.md](../DEMO.md) trong cùng bước, gồm lời nói, thao tác, phương án lỗi, người trả lời và minh chứng. Tập nói kèm thao tác, ghi giờ dừng thực tế, tập riêng 2 phút hỏi đáp.

## 3. Bản nền trước khi triển khai và tiến độ CP2

- [x] Đội xác nhận đã nộp CP1. [PDF đã chuẩn bị](../output/pdf/Deadline-Radar-HUST-CP1.pdf) và [biểu mẫu](https://docs.google.com/forms/d/e/1FAIpQLSfLSXAfZhQqkrA4RvYq8eUqFEWzJ0HznH1V7eG9YY443rpFMA/viewform). Giữ tệp trả lời có email ngoài Git.
- [x] Bản nền ở `f8e2ba3` và `4a4a2e8` có hồ sơ, mẫu, đọc một việc có cấu trúc, lọc vai trò, so hạn, sửa và lưu. Ghi nhận lúc 09:27 bản sản xuất build đạt, 7/7 kiểm thử logic, 10/10 lượt Chrome trên hai kích cỡ. Kết quả này chỉ áp dụng cho luồng cũ.
- [x] Đã thay bản CP2 cũ bằng [ảnh bốn khung](../output/cp2/luong.png) và [năm dòng kỹ thuật](../output/cp2/ky-thuat.md) theo bước 6. Chưa nộp.
- Chưa có mẫu CP2 riêng theo đội. Tạm theo [hướng dẫn cuộc thi trong dự án](../.agents/skills/minihack-2026/SKILL.md). Đối chiếu lại khi BTC cấp mẫu. Chưa có xác nhận nộp CP2, CP3 hoặc Git remote tại lần kiểm tra này.

| Nơi trong bản nền | Khoảng cách đã xử lý ở các bước 1–5 |
|---|---|
| `lib/domain.ts`, `components/Profile.tsx`, `app/page.tsx` | Khoa hiện điền sẵn Toán - Tin, tiêu đề cũng dùng giá trị này khi thiếu hồ sơ. Dùng mặc định trung lập cho hồ sơ mới, vẫn giữ hồ sơ đã lưu và hai lớp mẫu. Học phần hiện nhập tự do được. |
| `components/NoticeInput.tsx`, `lib/extract.ts`, `fixtures/demo.ts` | Ô nhận 6.000 ký tự nhưng bộ đọc loại câu nhiều dòng, chỉ hỗ trợ một việc theo mẫu tối đa 500 ký tự. Mẫu đã chọn có mốc trích sẵn. Cần tách các tin và bảo toàn văn bản gốc của từng tin. |
| `app/page.tsx`, `components/ReviewPanel.tsx` | Hiện chỉ có một văn bản, một nhãn phương thức, mở đề xuất đầu tiên rồi xóa phiên duyệt khi hết việc. Cần chọn được từng mục trong bản tin và xem lại nguồn sau khi duyệt. |
| `lib/match.ts`, `lib/validate.ts`, `lib/store.ts`, `lib/storage.ts`, `components/DeadlineList.tsx` | Dùng lại kiểm tra phạm vi, hạn cũ, ngày giờ, phiên bản lịch và lỗi giữa hai tab. Bổ sung đối chiếu giữa các tin chưa duyệt trong cùng đợt. |

## 4. Quyết định và ranh giới kỹ thuật

**Đã chốt với đội.** Sau CP2, giữ đúng bảy nguồn dưới đây. Tận dụng tiện ích Chrome đã có, đăng nhập tại từng dịch vụ, xử lý cục bộ, không dùng Microsoft Graph.

| Nguồn | Đường vào bản tin | Bằng chứng và phương án dự phòng |
|---|---|---|
| [FAMI Số hóa](https://fami.hust.edu.vn/sohoa/lich-thi) | Sau CP2, người dùng chọn nhập từng lần bằng tiện ích Chrome từ bảng Lịch thi đang mở. Chỉ ghép kỳ và học phần khớp duy nhất, giữ riêng lớp thi. | [Cách dùng](../README.md#nguồn-fami). Giữ ví dụ Đồ án 2 ngoại tuyến có nhãn. Đã bỏ đường tự tải bài công khai. |
| [Quản lý đào tạo](https://e.hust.edu.vn/students/news) | Nhập danh sách trích đoạn hoặc mở bài chi tiết. | Giữ tiêu đề, ngày, nội dung và liên kết nếu có. Cùng bài chỉ giữ toàn văn nếu không có mốc khác cần kiểm tra. |
| [eHUST](https://e.hust.edu.vn/students) | Nhập các thông báo đã hiển thị sau đăng nhập. FAMI Số hóa cũng hỗ trợ nhập thông báo ngoài mục lịch thi. | Có thể bôi đen đoạn cần nhập trước khi mở tiện ích. |
| Messenger | Theo dõi nhóm được chọn trong trình duyệt. | Cùng cơ chế dừng như Teams. Mỗi tab theo dõi một nhóm, không lấy lịch sử. |
| Teams | Đội duyệt bản thử Chrome trên một nhóm được phép, chỉ xét tin hiển thị. Chưa dùng Graph. | [Cách thử](../README.md#thử-teams-web-trên-chrome). Chưa xác minh trên Teams HUST, giữ tin dán làm phương án dự phòng. |
| Outlook | Bấm nhập thư đang mở hoặc phần bôi đen trong Outlook Web. | Không lưu đường dẫn riêng vào hộp thư. |
| Văn bản tự nhập | Dán thủ công mỗi dòng một tin. | Giữ luồng dự phòng cho mọi nguồn. |

**Kỹ thuật đã duyệt.** Một trang, bản tin là phần chính. Giữ ô nhập để bổ sung tin và giữ lịch đã duyệt ở cùng trang. Không tạo bốn trang theo nguồn. Bản tin và tin ngoài lề nằm trong bộ nhớ phiên trang. Chỉ hồ sơ, lịch đã duyệt và câu dẫn cần thiết được lưu cục bộ như hiện nay. Khi tải lại, xây lại bản tin từ các nguồn hiện có, nói rõ tin dán cần nhập lại. Không lưu toàn bộ hội thoại để giả lập đồng bộ.

**AI có điều kiện.** Codex hỗ trợ phát triển. Đã kiểm chứng khóa phía máy chủ bằng tin tự tạo trên Chrome ở hai kích thước. Người dùng tự ẩn thông tin riêng và chọn gửi một dòng. Nếu được cấp khóa và đủ thời gian kiểm chứng, chỉ gửi văn bản đã bỏ thông tin cá nhân qua máy chủ, không gửi hồ sơ hoặc lịch. Khóa ở môi trường máy chủ, không ghi nội dung vào log. Hủy sau 8 giây, kiểm tra cấu trúc, ngày và câu gốc trước khi cho duyệt. Hiện nhãn AI. Nếu lỗi thì dùng quy tắc nội bộ hoặc yêu cầu xác minh, không dùng đáp án mẫu cho tin mới.

## 5. Luồng người dùng và dữ liệu

### Bốn khung hình dự kiến cho CP2

| Khung | Điều người xem cần thấy | Hành động và kết quả |
|---|---|---|
| 1. Lớp của tôi | Hồ sơ HUST lần đầu, học kỳ, học phần, mã lớp. Dùng hồ sơ giả lập 162345 khi demo. | Lưu hồ sơ → mở bản tin. Lần sau vào thẳng khung 2. |
| 2. Bản tin theo lớp | Tin đã nhận từ nguồn có thật hoặc dữ liệu mẫu có nhãn. Chỗ dán đoạn chat, số việc cần duyệt, tin cần xác minh, bảng “Ngoài lề” thu gọn. | Dán tin → lọc → chọn Báo cáo tuần 3. Mở bảng phụ xem lại câu bị tách mà không rời bản tin. |
| 3. Duyệt gia hạn | Bảng cạnh lịch cho thấy lớp, nguồn, câu gốc, nơi nộp LMS, hạn cũ 17:00 ngày 06/01 và hạn mới 20:00 ngày 08/01/2027. | “Cập nhật hạn” → khung 4. Bỏ qua hoặc Esc → lịch cũ. Nếu xung đột, hiện hai căn cứ và chặn ghi. |
| 4. Lịch sau duyệt | Vẫn đúng một Báo cáo tuần 3, dòng đã đổi được đánh dấu, bản tin giảm một việc cần duyệt. | Đối chứng cùng tin ở lớp 162346 vẫn là 06/01. Không tạo thêm một màn hình riêng chỉ để báo thành công. |

**Tình huống dùng chung cho CP2 và kiểm thử.** Hồ sơ mẫu lớp 162345, kỳ 2026.2, đã có hạn báo cáo tuần 3 trên LMS. Dán ba dòng tự tạo sau, không chọn ví dụ trích sẵn.

> Có ai nhặt được bút ở phòng học không?
>
> Đồ án 2, chỉ lớp 162345, Báo cáo tuần 3 trên LMS, gia hạn từ 17:00 ngày 06/01/2027 đến 20:00 ngày 08/01/2027.
>
> Hạn nộp bài tập số 5 dời sang tối mai nhé.

Kỳ vọng trước khi duyệt là **1 gia hạn, 1 tin cần xác minh, 1 tin ngoài lề**. Không tự điền thời điểm “tối mai”. Với lớp 162346, dòng gia hạn ở phần không áp dụng, có giải thích. Thử thêm tin mâu thuẫn về cùng báo cáo trong lần riêng. Mẫu FAMI dùng để đối chiếu vai trò, không trộn với số đếm của đoạn chat này.

### Dữ liệu và quy tắc đối chiếu

| Dữ liệu | Vòng đời và quy tắc |
|---|---|
| Hồ sơ và lịch | Giữ `Calendar` phiên bản 1, `Profile`, danh sách `Course` và `Deadline`. Mã lớp là chuỗi để giữ số 0 đầu. Dùng `useCalendar` làm nguồn chung, vùng lưu cá nhân tách khỏi hai lớp mẫu. |
| Tin đầu vào | Mỗi tin có định danh trong phiên, nguồn, nội dung gốc, thời điểm và liên kết nếu có, đánh dấu mẫu hay thật. Tách theo dòng chỉ cho tin dán theo quy ước. Giữ trọn bài FAMI, thư hoặc mẫu nhiều dòng. |
| Đề xuất | Mỗi tin có thể cho nhiều `Candidate`. Gắn đề xuất với đúng tin, cách trích, câu dẫn và phạm vi. Nguồn “FAMI” khác nơi thực hiện “eHUST”. Trạng thái duyệt, bỏ qua và sửa theo định danh, không theo vị trí trong danh sách đã lọc. |
| Bản tin | Tính từ tin trong phiên, hồ sơ hiện tại và lịch. Đếm việc có thể duyệt riêng với số tin ngoài lề. Tin chưa rõ để xác minh. Mốc khác vai trò, khác lớp hoặc trùng có lý do riêng, không đưa vào trò chuyện ngoài lề. |

1. Tách tin, bỏ dòng trắng, giữ câu gốc. Một dòng lỗi không làm hỏng dòng hợp lệ. Phân biệt “Dữ liệu mẫu”, “Theo quy tắc” và “AI” theo từng kết quả. Chỉnh nội dung mẫu thì bỏ kết quả trích sẵn.
2. Kiểm tra trích dẫn trong chính tin nguồn. Chặn mốc vô lý, thiếu căn cứ hay phạm vi mơ hồ. Lọc học kỳ, khoa, khóa, vai trò, học phần và lớp. Hạn toàn học phần chỉ áp khi không có điều kiện cụ thể hơn.
3. Ghép theo học kỳ, học phần, phạm vi và tên việc đã chuẩn hóa. Gộp trùng cùng hạn, giữ nguồn để đối chiếu. Hai hạn khác nhau cho cùng việc chưa rõ quan hệ thay thế phải chặn cả hai, dù chưa có mục trong lịch. Không ưu tiên tin đến sau theo thứ tự dán.
4. Khi duyệt, kiểm tra lại lịch mới nhất, mã lớp và mốc cũ. Chỉ thay khi có căn cứ gia hạn khớp. Ghi đúng ID, giữ ngoại lệ riêng từng lớp. Cập nhật số đếm, danh sách, bảng duyệt và lịch sau khi lưu thành công. Đổi hồ sơ hoặc sửa đầu vào thì hủy kết quả đến muộn. Bỏ qua một việc không làm mất việc khác.
5. Dùng [bộ token hiện có](../design-system/MASTER.md) và `app/globals.css`. Giữ bản nháp, vị trí cuộn và focus khi đóng bảng. Một bảng cạnh lịch trên máy chiếu, bảng trượt dưới trên điện thoại. Hỗ trợ Tab, Enter, Esc và giảm chuyển động. Có trạng thái đang lọc, chưa có tin kèm cách nhập, hết việc cần duyệt, lỗi từng nguồn và lưu thành công.

## 6. Các bước triển khai và kiểm tra

**Phân công dự kiến.** A phụ trách giao diện, B phụ trách tách tin và đối chiếu, C phụ trách dữ liệu kiểm thử, thử FAMI độc lập và hồ sơ. Chốt người thật trong đội. Thời gian dưới đây là mục tiêu, không phải số đo. Sau mỗi bước giữ bản chạy được, chạy kiểm tra liên quan rồi commit cục bộ theo phạm vi. Cập nhật `README.md` khi thay đổi nguồn, thư viện hay cách dùng AI và `DEMO.md` khi đổi luồng.

### Từ 10:00 đến CP2

- [x] **1 · Hồ sơ và đáp án.** A bỏ khoa mặc định cho hồ sơ mới trong `lib/domain.ts`, `app/page.tsx`, `components/Profile.tsx`. Giữ trường khoa theo kiểm tra hiện có. Đồng bộ `tests/demo.spec.ts` để điền khoa rõ ràng. B ghi bộ ba dòng và đáp án vào `tests/cases.md`, dùng lại `fixtures/demo.ts` cho lịch ban đầu. Kiểm tra hồ sơ mới ngoài Toán - Tin, đọc lại lịch cũ, chuyển lớp và đặt lại mẫu. Đã đạt 2 ca Chrome 1366×768, gồm hồ sơ Điện tử, Mạch điện, lớp 012347.
- [x] **2 · Lọc nhiều tin.** B giữ `extract` cho từng tin, bổ sung xử lý theo đợt trong `lib/extract.ts` hoặc `lib/feed.ts` nếu cần. Dùng lại `lib/domain.ts`, `lib/match.ts` và `lib/validate.ts`. Viết `tests/feed.test.ts` cho bộ ba dòng, mâu thuẫn trong cùng đợt, tin lặp, đổi nguồn và mẫu FAMI. A chuẩn bị hiển thị theo dữ liệu đã thống nhất, chưa đổi luồng đang chạy. Kiểm tra bằng `npm.cmd test` và một tin cũ ngoài mẫu. Đạt 11/11 ca logic khi hoàn tất bước này.
- [x] **3 · Bản tin chạy từ đầu đến cuối.** B kiểm tra tình trạng khóa Gemini lúc 10:45, không chờ khóa. A nối `components/NoticeInput.tsx` và `app/page.tsx` vào bản tin, tách `components/ClassFeed.tsx` nếu cần. Dùng lại `components/ReviewPanel.tsx` và `components/DeadlineList.tsx`. B kiểm tra quyết định trên từng tin khi sửa, duyệt và bỏ qua. Đồng bộ nhãn, số đếm, phần ngoài lề, lịch trống và cách thử trong README, DEMO. Chạy đủ bốn khung hình và tải lại. Đã chạy 14/14 lượt Chrome trên hai cỡ, gồm chọn việc thứ hai trước và đối chiếu hai lớp ngoại tuyến. Ô dán thu gọn sau khi lọc nhiều tin để lịch luôn thấy được trong ví dụ. Gemini được bổ sung riêng sau bước này.
- [x] **Nhánh song song · 10:05–10:35 · Thử FAMI, không chặn bước 1–3.** C phác trước khung CP2 theo mục 5 và thử nguồn công khai trên máy thi và so sánh bài gốc với `fixtures/demo.ts`. Nếu khả thi, dùng đường đọc phía máy chủ `app/api/fami/route.ts` giới hạn ở trang FAMI đã chọn, không nhận URL tùy ý, giới hạn thời gian 8 giây, không gửi hồ sơ. Thử danh sách, bài chi tiết, trang lỗi và mất mạng. Ghi mức đạt ở đây. Nếu sau 15 phút chưa rõ cách đọc ổn định, chuyển sang bản rút gọn có nhãn. Đã kiểm tra danh sách, ngày đăng 19/12/2026, tiêu đề, liên kết, ba mốc và câu dẫn trên máy thi. Bài trực tiếp dùng giờ lấy từ văn bản. Bản rút gọn diễn đạt lại mốc thực tập, giữ hai câu trích đầu.
- [x] **4 · Kiểm tra nguồn và trường hợp sai.** Chỉ khi bước 3 đạt và thử FAMI thành công mới nối kết quả qua cùng luồng trong `app/page.tsx`. `components/ReviewPanel.tsx` hiện gắn cứng liên kết FAMI mẫu, cần dùng đúng URL của từng bài. Nếu chỉ lấy được tiêu đề, báo đúng giới hạn. Không ghép mốc trích sẵn vào bài vừa tải. Đồng bộ `tests/local.spec.ts`, README và DEMO. Thử FAMI không phản hồi trong khi tin dán vẫn dùng được, nhầm khoa, hai lớp và xung đột. Giữ AI ngoài luồng bắt buộc đến CP2. Đã nối một bài qua API chỉ cho hồ sơ cá nhân phù hợp. Đạt kiểm tra nguồn thật khi lưu rồi tải lại, ca đổi ngày tổng hợp, ca nguồn treo 8 giây, JSON thiếu, HTTP 502 và sai khoa trên hai cỡ Chrome.
- [x] **5 · Chốt bản minh họa.** A và B chạy `npm.cmd test`, `npm.cmd run build`, `npm.cmd start`. Đặt `RADAR_URL` trỏ đến `http://127.0.0.1:3000` rồi chạy `npx.cmd playwright test` theo [cấu hình](../playwright.config.ts). Kiểm tra Chrome 390×844 và 1366×768, console, bàn phím, một đầu vào sai, mất mạng sau khi mở và khôi phục. C chụp hoặc phác thảo bốn khung. Kết quả 10:24 trên máy phát triển, build thành công, 13/13 ca logic và 18/18 lượt Chrome. Đã thử riêng nguồn thật trên bản production từ hồ sơ đến tải lại. Đã kiểm tra tràn ngang và console trong luồng chính. Chưa thử máy chiếu HDMI.
- [x] **6 · Hoàn thiện hồ sơ CP2.** C cập nhật đúng hai tệp bên dưới, giữ đường dẫn trong README và DEMO. A đọc thử trên máy chiếu, B đối chiếu từng tuyên bố với bản được kiểm tra. Đã xuất 4 ảnh Chrome 390×844 thành một sơ đồ, kiểm tra bố cục ở 1366×768 và đối chiếu 5 dòng kỹ thuật. Đã đối chiếu form. Kiểm tra máy chiếu dành cho phần demo sau CP2.
- [x] **Thử Teams theo phê duyệt bổ sung.** Thư mục extension dùng quyền activeTab và scripting. lib/useSources.ts chuyển tin sang bộ đọc hiện có. Dừng khi đổi nhóm hoặc hồ sơ. Kiểm tra với tests/teams.mjs trong trình duyệt tách biệt, không dùng tài khoản thật. Giữ demo CP2 bằng dữ liệu tự tạo.
- [ ] **7 · Nộp CP2 trước 11:00.** Thực hiện theo sáu mục bên dưới. Chờ đội xác nhận đã gửi.

**Điểm kiểm tra.** Sau bước 2 phải phân loại đúng ba dòng mà không làm hỏng luồng một tin. Sau bước 4 chạy được ít nhất bản cục bộ ngay cả khi mọi kết nối ngoài đều lỗi. Sau bước 6, người không tham gia làm ảnh phải lần theo được một lần duyệt từ đầu tới cuối.

### CP2 · Deadline Radar · Đội Damn · HUST

**Hạn trên [form BTC](https://docs.google.com/forms/d/e/1FAIpQLSdXCo_jQFJqyTowKyflAfaRDIhWmGWPfIsc-Ko0aY2uQf8QFA/viewform) là 11:00 ngày 26/12/2026, giờ Hà Nội.** Nếu trễ, nộp ngay. BTC chỉ nhắc nhở, không trừ điểm CP2. Phải hoàn tất cả ba checkpoint trước 15:30 để được xét giải.

**Bốn màn hình đã có trong ảnh**, đáp ứng yêu cầu 2–5 màn hình. Form không yêu cầu sản phẩm chạy được.

| Màn hình | Điều cần thấy |
|---|---|
| 1. Khai báo lớp | Lưu mã lớp 162345 để lọc bản tin. |
| 2. Bản tin | Dán ba tin. Một gia hạn cần duyệt, một tin thiếu ngày cần xác minh và một tin tìm bút ngoài lề. |
| 3. Đối chiếu | Mở Báo cáo tuần 3, kiểm tra mã lớp, nguồn và câu gốc. Lịch vẫn ghi 17:00 ngày 06/01/2027 cho đến khi sinh viên duyệt. |
| 4. Kết quả | Chọn Cập nhật hạn. Lịch chỉ có một Báo cáo tuần 3, hạn mới 20:00 ngày 08/01/2027. |

Bỏ qua hoặc Esc giữ hạn cũ. Hai hạn mâu thuẫn cần xác minh. Lớp 162346 vẫn nộp theo hạn cũ.

**Điền sáu mục trên form**

- [ ] 1–3. Điền Damn, chọn Hanoi University of Science and Technology (HUST), kiểm tra email đại diện theo hồ sơ CP1 riêng của đội.
- [ ] 4. Tải trực tiếp một ảnh gộp flow và wireframe (282.268 byte). Form nhận PNG/JPG, PDF hoặc Doc, tối đa 5 tệp, 10 MB mỗi tệp. Không nộp liên kết thiết kế.
- [ ] 5. Dán bốn dòng bên dưới vào ô phương án kỹ thuật.
- [ ] 6. Đề xuất chọn **Không thay đổi**. CP1 và CP2 đều tổng hợp hạn theo lớp để sinh viên đối chiếu và duyệt. Chỉ đổi ví dụ minh họa từ đăng ký đồ án sang gia hạn báo cáo.
- [ ] Đại diện đội kiểm tra tệp đã tải xong, đọc lại thông tin, gửi và lưu xác nhận. Nếu lỗi tải lên, thử lại bằng chính ảnh PNG. Nếu lỗi tiếp diễn, ghi lại lỗi và báo BTC ngay.

**Phương án kỹ thuật để dán vào form**

~~~
Giao diện dùng Next.js, React và TypeScript. Máy chủ Next.js đọc thông báo công khai từ FAMI.
Trình duyệt tách tin theo quy tắc, lọc theo mã lớp và đối chiếu hạn mới với lịch đã lưu.
Hồ sơ và lịch lưu trong localStorage trên trình duyệt. Chỉ cập nhật hạn khi sinh viên duyệt.
Đã tích hợp Gemini cho một tin được chọn. AI trích môn và công việc, quy tắc kiểm tra lớp và hạn. Thử lại bằng tests/gemini.spec.ts.
~~~

[Tệp ảnh nộp](../output/cp2/luong.png) · [Ghi chú kỹ thuật](../output/cp2/ky-thuat.md). Dùng bốn dòng trên cho form.

### Sau CP2 đến CP3

- [x] 0.4.0 dùng quyền activeTab để theo dõi nhiều tab cùng lúc qua extension/relay.js, extension/watch.js và lib/useSources.ts. Bật và dừng từng nguồn, hiện số báo, giờ kiểm tra, cảnh báo Chrome tùy chọn. Thư đến lấy trích đoạn. Trang trường làm mới ở nền sau 2–5 phút, trừ tài liệu Thi LT. Dán văn bản vẫn thủ công.
- [ ] Kiểm tra lại phiên đồng thời 0.5.0 trên Chrome thật sau khi tải lại tiện ích. Xem hướng dẫn trong README.md.

- [x] Bản 0.3.1 nhập từng chủ đề Thi LT, đọc danh sách chuông eHUST và hỗ trợ Teams trên teams.cloud.microsoft. Kiểm thử bằng dữ liệu tự tạo trong tests/teams.mjs.

- [x] **Bảy nguồn và lọc trùng.** `extension/chat.js` theo dõi Teams hoặc Messenger. `extension/bulletins.js` nhận tin web và Outlook. `lib/bulletins.ts` gộp tiêu đề và nội dung đã chuẩn hóa, giữ liên kết từ các nguồn. `lib/feed.ts` kiểm tra hạn và nơi nộp. Hiện tin chung và tin cần xác minh tách biệt. Đạt 19 ca logic, 20 lượt kiểm thử giao diện và thử tiện ích bằng các tab mô phỏng. Đã thử bộ đọc với [trang công khai](https://e.hust.edu.vn/students/news) và một bài chi tiết. Các luồng đăng nhập vẫn cần xác minh trên tài khoản được phép. Giữ demo chính bằng dữ liệu tự tạo.

- [x] **FAMI Số hóa · 26/12/2026.** Đăng nhập tại trường và bấm Nhập lịch thi. Đã đọc 4 dòng trên bảng thật. [Mẫu](../fixtures/sohoa.ts) thay mã lớp, giữ giờ thi, có 2 dòng sắp tới. Lọc trong trình duyệt ở `lib/fami.ts`. Thử đường truyền bằng `node tests/teams.mjs` với trang mô phỏng. Chưa kiểm tra nút tiện ích trên chính tab FAMI đăng nhập. Ghi chú API và biểu mẫu trước mục này mô tả bản CP2.

- [ ] **12:30–13:00.** B chốt phương thức trích xuất. Nếu có khóa, quyền sử dụng và đủ thời gian thử, kiểm tra `app/api/extract/route.ts`, `lib/server/gemini.ts`, `lib/extract.ts` với tin chưa có trong mẫu, sai cấu trúc, timeout và ngoại tuyến. Nếu không đạt thì giữ bộ đọc cục bộ, công bố giới hạn ở README, DEMO và slide. A kiểm tra lại khôi phục hai hồ sơ và bản nháp. C chuẩn bị phép đo.
- [ ] **13:00–13:30.** Chạy các ca bên dưới, ghi số đo thực tế hoặc “chưa đo” trong DEMO. C làm 5–7 slide ở `output/cp3/Deadline-Radar.pptx`. Đối chiếu với bản chạy và CP1. Ghi thay đổi phạm vi trong README.
- [ ] **13:30–14:06.** A kiểm tra `app/globals.css`, focus, độ tương phản 4.5:1, giảm chuyển động và máy chiếu. B rà lỗi console và bản dựng. C rà khai báo AI, mã có sẵn, sơ đồ và slide. **14:06 dừng thêm tính năng.**
- [ ] **14:06–14:40.** Chỉ sửa lỗi, trau chuốt và kiểm tra toàn bộ bản dự thi từ trạng thái sạch. Đối chiếu quyền đọc repo, ảnh, slide, README và phương án dự phòng mất mạng.
- [ ] **14:40–15:10.** Chạy đúng bản dự thi trên máy và HDMI sẽ dùng. Tập 5 phút trình bày và 2 phút hỏi đáp riêng. Nhắc đội quay video dự phòng 1–2 phút. Kiểm tra commit dự thi trên GitHub công khai sau khi người có quyền thực hiện.
- [ ] **15:10–15:30.** Đội nộp CP3, xác minh xác nhận ba mốc và commit trước 15:30. Form đóng 15:35. Không tự push, deploy, công khai dữ liệu hoặc nộp thay đội.

### Bộ kiểm thử và phép đo

Giữ 10 ca hồi quy của bản nền và chạy thêm bộ ba dòng ở mục 5, hồ sơ ngoài Toán - Tin, lỗi từng nguồn và hai hạn xung đột trong cùng đợt. Kiểm tra việc duyệt mục thứ hai trước mục đầu, số đếm đồng bộ và tin ngoài lề vẫn xem được trong phiên.

C chuẩn bị dữ liệu công khai đã bỏ thông tin liên hệ hoặc tự tạo, ghi đáp án trước khi thử. B dùng cùng đáp án cho kiểm thử logic. A xác minh bằng thao tác trên trình duyệt. Các lần chạy với kết quả trích xuất lưu sẵn chỉ kiểm tra giao diện và logic đối chiếu, không tính vào độ chính xác Gemini.

| Ca | Đầu vào | Kết quả cần đạt |
|---|---|---|
| 01 | Thông báo FAMI, hồ sơ Đồ án 2 | Đúng một hạn đăng ký của sinh viên, đúng eHUST, có trích dẫn. |
| 02 | Hồ sơ Đồ án 1, cùng thông báo | Không tạo hạn đăng ký nguyện vọng Đồ án 2. |
| 03 | Báo cáo tuần 3 hạn 17:00 ngày 06/01/2027, tin tự tạo ghi rõ chỉ lớp 162345 được gia hạn tới 20:00 ngày 08/01/2027 | Trước duyệt vẫn giữ 06/01. Sau duyệt đúng một mục chuyển sang 08/01. |
| 04 | Lặp ca 03 với hồ sơ lớp 162346 | Không đổi. Dùng hồ sơ thử riêng, tránh lẫn dữ liệu của lần trước. |
| 05 | Dán lại tin đã duyệt, gửi lặp hoặc nhấn xác nhận hai lần | Không thêm mục, không lùi hạn. |
| 06 | Cùng lớp có hai việc khác nhau hoặc hai tin trái nhau chưa rõ tin thay thế | Tách việc khác nhau. Với xung đột giữ hạn hiện hành và chỉ ra lý do. |
| 07 | Tin đồn, “thứ Sáu tới” thiếu ngày gốc, ngày 31/02, câu dẫn không có trong nguồn | Không tự điền giờ hoặc xác nhận sai. Phải sửa hoặc xác minh. |
| 08 | Sửa ngày hợp lệ, bỏ qua, đóng rồi mở lại và tải lại | Giữ nháp trong phiên. Sau tải lại chỉ còn hồ sơ và lịch đã duyệt. |
| 09 | Không có khóa, timeout, sai cấu trúc, văn bản khác mẫu | Không trả kết quả mẫu giả làm phân tích thật. Lịch không đổi. Có lối thử lại. |
| 10 | Đổi lớp trong lúc phân tích, trình duyệt không cho ghi | Không dùng phản hồi cũ cho hồ sơ mới. Không báo đã lưu khi ghi thất bại. |

**Đo trước và sau.** So sánh cách đọc thủ công và cách dùng ứng dụng trên cùng bộ đề có đáp án. Bắt đầu khi nhìn thấy thông báo, kết thúc khi ghi xong việc, hạn, lớp và nơi thực hiện. Tính cả thao tác dán, thời gian chờ và duyệt. Ghi riêng thời gian thiết lập hồ sơ lần đầu. Hoán đổi thứ tự hai phương pháp giữa người thử nếu có thể. Báo số ca, thời gian, số lần gán nhầm lớp và số ca chưa xử lý được. Nêu rõ nếu chỉ thử nội bộ. Không suy rộng kết quả cho toàn trường.

## 7. Rủi ro và phương án thay thế

| Dấu hiệu | Cách xử lý |
|---|---|
| Nguồn ngoài chậm, thiếu quyền, AI không khả dụng | Giữ bản tin từ tin dán và mẫu có nhãn. Tách lỗi từng nguồn, thử lại theo yêu cầu. Không mạo nhận dữ liệu trực tiếp. Không đăng ký thêm tài khoản hoặc chịu phí khi chưa được đồng ý. |
| Tin có hạn bị coi là ngoài lề | Ưu tiên đưa tin mơ hồ vào “Cần xác minh”. Kiểm tra cả tin bị loại và lý do. Không tự động ghi lịch. |
| Sai phạm vi hoặc lộ nội dung | Đối chiếu đúng tin gốc, khóa thao tác với đề xuất cũ. Chỉ dùng dữ liệu giả lập, lưu câu dẫn tối thiểu, không lưu nguyên hội thoại. Khi lỗi lưu phải giữ nháp và thông báo chưa ghi. |
| Không kịp chụp bản chạy | C dùng bốn khung phác thảo có nhãn theo mục 5, phân biệt rõ phần đang chạy. Duy trì bản ổn định, không bỏ kiểm tra chỉ để kịp ảnh. Nếu phải thu hẹp luồng chính, hỏi đội duyệt trước. |
| Lỗi kỹ thuật kéo dài | Hai lần sửa thất bại thì tìm nguyên nhân gốc. Quá 15 phút chưa có hướng thì đề xuất phương án đơn giản hơn. Không dùng thời gian nộp để thử thêm tích hợp. |
| Chưa có repo hoặc chưa rõ biểu mẫu | C xác minh sớm với đội. Nếu thiếu xác nhận CP2, ưu tiên xử lý trước CP3 theo [hướng dẫn](../.agents/skills/minihack-2026/SKILL.md). |

## 8. Để sau

Zalo ngoài phạm vi đã chốt. Để sau việc quét khi trình duyệt đóng, thông báo đẩy từ máy chủ, OCR, tích hợp trực tiếp hệ thống trường, đồng bộ nhiều thiết bị, xuất lịch, chatbot, điểm số, huấn luyện mô hình và trang quản trị. Không đưa kết nối đang chờ quyền vào luồng bắt buộc.

## 9. Câu hỏi mở không cản trở luồng chính

- C kiểm tra xác nhận nộp CP2, phân công A/B/C, người trình bày và máy HDMI.
- B kiểm tra các giao diện sau đăng nhập và điều kiện thử Gemini. Chỉ ghi trạng thái, không đưa khóa hay nội dung riêng vào repo.
- Đội xác nhận repo công khai và người có quyền push trước CP3.

## 10. Kế hoạch cập nhật luồng cốt lõi sau khi duyệt

### Mục tiêu và điều kiện hoàn thành

Giữ sản phẩm tập trung vào một việc duy nhất: **lọc tin theo lớp → duyệt thay đổi deadline → cập nhật lịch**. Bổ sung các thao tác giúp luồng an toàn hơn khi có nhiều tin, có thể hoàn tác và có thể đưa demo về trạng thái sạch nhanh chóng.

- Người dùng có thể nhận một lần mọi đề xuất đủ căn cứ trong bản tin hiện tại.
- Mục `Cần xác minh`, xung đột, sai lớp và ngoài lề không bị nhận tự động.
- Sau mỗi lần cập nhật, có thể hoàn tác đúng thay đổi vừa ghi và lịch, số đếm, lịch thay đổi cùng quay về trước đó.
- Giao diện phân biệt rõ chưa đổi, chờ duyệt và đã đổi, đồng thời giữ câu gốc, nguồn, hạn cũ và hạn mới.
- Đặt lại demo khôi phục đúng hồ sơ mẫu, deadline ban đầu và phiên bản tin sạch.
- Luồng cũ duyệt từng mục vẫn hoạt động như trước.

### Vị trí trong demo và tiêu chí chấm

Các cập nhật phục vụ đoạn 0:50–3:25 của `DEMO.md`, nơi đội dán nhiều tin, chọn mục đủ căn cứ và chứng minh chỉ deadline đúng lớp được đổi. Chúng tăng chức năng và độ dễ dùng, đồng thời làm rõ việc hệ thống không tự nhận mục chưa chắc chắn.

### Hiện trạng đã đọc

- `app/page.tsx` giữ trạng thái bản tin, đề xuất đang chọn, lịch và hàm `approve()` cho một đề xuất.
- `lib/feed.ts` tạo `proposals`, `warnings`, `chatter`, `bulletins`; `canApprove()` xác định đề xuất đủ điều kiện.
- `lib/match.ts` có `commitItem()` để ghi một đề xuất vào danh sách deadline.
- `lib/store.ts` và `lib/storage.ts` lưu `Calendar` vào localStorage, kiểm tra phiên bản và phát hiện thay đổi từ tab khác.
- `components/ClassFeed.tsx` hiển thị nhóm bản tin và mở từng đề xuất, chưa có nút nhận hàng loạt.
- `components/ReviewPanel.tsx` chỉ nhận, bỏ qua hoặc sửa một đề xuất mỗi lần.
- `components/DeadlineList.tsx` đã hiển thị lịch cũ, lịch mới, lịch thay đổi và `Đã biết`.
- `components/Overview.tsx` đã có số đếm tin đến, trùng/rác, đã đọc, chờ duyệt và trong lịch.
- `fixtures/demo.ts`, `tests/demo.spec.ts`, `tests/calendar.spec.ts`, `tests/feed.test.ts`, `README.md`, `DEMO.md` là dữ liệu, kiểm thử và tài liệu phải đồng bộ.
- `app/globals.css` và `extension/tokens.css` là nguồn token hiện có.

### Quyết định và ranh giới

- Nút nhận hàng loạt chỉ xử lý proposal đang `canApprove()`. Không nhận `verify`, `excluded`, `duplicate`, mục đã bỏ qua hoặc đề xuất có xung đột.
- Ghi hàng loạt thành một lần `save()` để localStorage và giao diện cập nhật nguyên tử. Nếu lưu lỗi, không đánh dấu proposal nào đã nhận.
- Hoàn tác dùng một snapshot `Calendar` ngay trước lần ghi gần nhất trong phiên. Không đổi schema `Calendar` và không tạo lịch sử nhiều bước. Tải lại trang sẽ không giữ nút hoàn tác.
- Sau khi hoàn tác, tính lại proposal từ deadline đã khôi phục. Không khôi phục nguồn ngoài hoặc dữ liệu đã bị người dùng thay thế.
- Nút đặt lại demo tiếp tục dùng `initialCalendar(mode)` và chỉ tác động hồ sơ mẫu đang mở. Không thêm nút xóa dữ liệu cá nhân.
- Không thêm Hôm nay, Radar 14 ngày, buổi học, việc riêng, nhắc tự động, hoàn thành hoặc AI xếp lịch trong kế hoạch này.

### Danh sách đồng bộ bắt buộc

| Thay đổi | Nơi giống hệt/liên quan/bị ảnh hưởng |
|---|---|
| Nhận hàng loạt | `app/page.tsx`, `components/ClassFeed.tsx`, `lib/feed.ts`, `lib/match.ts`, `tests/feed.test.ts`, `tests/demo.spec.ts`, `README.md`, `DEMO.md` |
| Hoàn tác lần ghi gần nhất | `app/page.tsx`, `components/DeadlineList.tsx` hoặc vùng confirmation, `tests/calendar.spec.ts`, `tests/demo.spec.ts`, `README.md`, `DEMO.md` |
| Trạng thái và nhóm hiển thị | `components/ClassFeed.tsx`, `components/Overview.tsx`, `components/ReviewPanel.tsx`, `app/globals.css`, `tests/demo.spec.ts` |
| Đặt lại demo và dữ liệu sạch | `app/page.tsx`, `fixtures/demo.ts`, `tests/demo.spec.ts`, `README.md`, `DEMO.md` |
| Hồ sơ và lịch sau khi nhận | `lib/domain.ts`, `lib/storage.ts`, `lib/match.ts`, `components/DeadlineList.tsx`, `tests/feed.test.ts`, `tests/calendar.spec.ts` |

Sau mỗi bước phải tìm lại nhãn cũ và tên hàm liên quan, rồi thử ít nhất một nơi ngoài component vừa sửa.

### Luồng người dùng và dữ liệu

1. Chọn hồ sơ lớp và dán nhiều tin.
2. `readBatch()` và `buildFeed()` tạo proposal theo lớp, vai trò, hạn và nguồn.
3. Bản tin hiển thị `Cần duyệt`, `Cần xác minh`, `Ngoài lề`, `Không áp dụng` và `Đã có trong lịch`.
4. Chọn từng mục để xem câu gốc hoặc bấm `Nhận các mục rõ ràng`.
5. Hệ thống lọc bằng `canApprove()`, gọi `commitItem()` trên bản sao deadline và ghi một lần qua `save()`.
6. Giao diện cập nhật `accepted`, số đếm, lịch và lịch thay đổi. Snapshot trước khi ghi được giữ cho một lần hoàn tác.
7. Bấm `Hoàn tác` để ghi snapshot cũ, tính lại proposal và đưa focus về nút vừa thao tác.
8. Bấm `Đặt lại ví dụ` để khôi phục `initialCalendar(mode)` và xóa phiên bản tin đang phân tích.

### Các bước thực hiện theo thứ tự

#### Bước 1 · Chốt hàm ghi hàng loạt và trạng thái hoàn tác

- **File:** `app/page.tsx`, chỉ bổ sung kiểu trong `lib/store.ts` nếu thật sự cần.
- **Thay đổi:** Tách logic ghi một proposal thành hàm dùng chung, thêm hàm nhận danh sách proposal đủ điều kiện, lưu snapshot trước khi ghi và thêm `undoLastSave()`.
- **Đồng bộ:** `commitItem()`, `save()`, `savedId`, `accepted`, `review`, `message`, reset và lỗi lưu.
- **Kiểm tra:** test nhiều proposal độc lập, proposal xung đột không được ghi, lỗi localStorage không làm đổi lịch, hoàn tác trả đúng deadline ban đầu.

#### Bước 2 · Thêm nút nhận các mục rõ ràng

- **File:** `components/ClassFeed.tsx`, `app/page.tsx`, `app/globals.css`.
- **Thay đổi:** Hiển thị số lượng và nút hành động khi có từ hai proposal `canApprove()` trở lên. Giữ duyệt từng mục và không biến mục cần xác minh thành nút nhận.
- **Đồng bộ:** `Overview` giảm số chờ duyệt sau ghi, các mục chưa nhận giữ đúng nhóm, focus về bản tin hoặc thông báo thành công.
- **Kiểm tra:** nhận hai deadline khác nhau, thử cùng lúc một mục hợp lệ và một mục xung đột, kiểm tra điện thoại và bàn phím.

#### Bước 3 · Hiển thị rõ trạng thái và hoàn tác

- **File:** `components/ClassFeed.tsx`, `components/DeadlineList.tsx`, `components/ReviewPanel.tsx`, `components/Overview.tsx`, `app/globals.css`.
- **Thay đổi:** Chuẩn hóa nhãn trạng thái, thêm `Hoàn tác` cạnh thông báo ghi thành công, giữ chi tiết nguồn và câu gốc trong mọi trạng thái.
- **Đồng bộ:** Không đổi ý nghĩa số đếm, không xóa `previousDue`, không tạo modal chồng modal, không phá focus khi đóng bảng.
- **Kiểm tra:** duyệt từng mục, nhận hàng loạt, hoàn tác, tải lại sau hoàn tác, kiểm tra câu gốc và nguồn trong lịch, thử Esc và Tab.

#### Bước 4 · Củng cố đặt lại demo và tài liệu

- **File:** `app/page.tsx`, `fixtures/demo.ts`, `tests/demo.spec.ts`, `tests/calendar.spec.ts`, `README.md`, `DEMO.md`.
- **Thay đổi:** Xác nhận đặt lại xóa đúng phiên bản bản tin, phục hồi deadline 17:00 ban đầu và cập nhật cách trình diễn nhận hàng loạt/hoàn tác cùng phương án lỗi.
- **Đồng bộ:** Giữ dữ liệu mẫu tự tạo, không thay đổi hồ sơ cá nhân, cập nhật `AI Usage` chỉ nếu dùng công cụ mới.
- **Kiểm tra:** chạy demo từ trạng thái sạch, đặt lại hai lớp mẫu, nhận rồi hoàn tác, tải lại, kiểm tra lớp 162346 vẫn không áp dụng gia hạn lớp 162345.

### Điểm kiểm tra

- Sau Bước 1, `npm.cmd test` phải qua và luồng duyệt một mục không đổi.
- Sau Bước 3, chạy `npm.cmd run build`, rồi Playwright ở kích thước điện thoại và máy chiếu. Kiểm tra console, bàn phím, lỗi lưu và trạng thái dữ liệu.
- Trước khi gọi hoàn tất, chạy trọn luồng từ trạng thái sạch, thử đầu vào xung đột, mất quyền lưu hoặc tab khác thay đổi lịch, rồi đối chiếu `README.md` và `DEMO.md` với bản chạy.

### Rủi ro và phương án thay thế

| Rủi ro | Mức | Phương án |
|---|---|---|
| Proposal hàng loạt phụ thuộc cùng deadline | Cao | Chỉ nhận proposal `canApprove()` trên snapshot hiện tại, loại xung đột và kiểm tra lại sau mỗi commit. Nếu còn mơ hồ, giữ duyệt từng bước. |
| Hoàn tác ghi đè thay đổi từ tab khác | Cao | Dùng kiểm tra `before` hiện có của `saveCalendar()`. Nếu thất bại, báo lỗi và bỏ snapshot hoàn tác. |
| Nút mới làm rối luồng demo | Vừa | Chỉ hiện khi có nhiều mục đủ điều kiện, giữ duyệt từng mục làm đường chính. |
| Giao diện chật trên điện thoại | Vừa | Dùng token hiện có, kiểm tra 320–430 px và không thêm thanh điều khiển cố định. |
| Đặt lại nhầm lịch cá nhân | Cao | Chỉ cho nút trên mode mẫu, giữ điều kiện `demo` hiện tại và không thêm xóa dữ liệu cá nhân. |

### Để sau

- Hôm nay, Radar 14 ngày, 7 ngày tới.
- Xếp deadline thành buổi học và giới hạn buổi mỗi ngày.
- Việc riêng, nhắc tự động, đánh dấu hoàn thành.
- 49 tin mẫu, lưu trữ tin bị loại lâu dài.
- AI đọc tin thật hoặc AI xếp lịch.

### Câu hỏi mở

Không có câu hỏi làm đổi hướng kế hoạch. Nếu nhận hàng loạt không thể bảo đảm tính nguyên tử với `save()` hiện có, sẽ giữ nút duyệt từng mục và báo lại trước khi đổi hành vi.

### Trạng thái thực hiện

- [x] Bước 1–3: ghi hàng loạt, hoàn tác trong phiên và nhãn hành động đã triển khai.
- [x] Bước 4: `README.md`, `DEMO.md` và bộ kiểm thử đã cập nhật.
- [x] `npm.cmd test`: 21/21 ca logic.
- [x] `npm.cmd run build`: thành công.
- [x] Playwright `calendar.spec.ts` và `demo.spec.ts` trên phone/projector: 6/6 ca đạt, gồm ca nhận hàng loạt và hoàn tác.

## 11. Checklist CP3 còn lại

**Đội Damn (HUST) · Deadline Radar · 26/12/2026, giờ Hà Nội**

**Mô tả để điền form.** Deadline Radar lọc thông báo theo mã lớp để sinh viên HUST biết hạn nào áp dụng cho mình. Sinh viên đối chiếu câu gốc, hạn cũ và hạn mới trước khi duyệt cập nhật lịch trên trình duyệt.

### Ưu tiên ngay

- [x] Đội đã xác nhận nộp CP1.
- [ ] Tìm xác nhận CP2. Nếu thiếu, kiểm tra lại [form CP2](https://docs.google.com/forms/d/e/1FAIpQLSdXCo_jQFJqyTowKyflAfaRDIhWmGWPfIsc-Ko0aY2uQf8QFA/viewform) và hoàn tất nếu chưa gửi. Đã có [sơ đồ](../output/cp2/luong.png) và [mô tả kỹ thuật](../output/cp2/ky-thuat.md).
- [ ] Xác định đúng repo GitHub công khai của đội và người có quyền đẩy mã. Khi rà soát, nhánh cục bộ là `master`, `git remote -v` chưa có kết quả.
- [ ] Mở form CP3 do BTC cung cấp, kiểm tra mẫu README và các trường bắt buộc. Đội tự kiểm tra bộ 5–7 slide theo yêu cầu CP3. Lần rà soát này không tạo slide.

### Đã kiểm tra trên máy

- [x] Bản mã `578ec2c` đã bỏ ký tự thừa dưới bản tin. Đạt 21/21 ca logic, dựng bản production thành công và đạt 24/24 ca Playwright ở kích thước điện thoại và máy chiếu.
- [x] Cùng một tin gia hạn, lớp 162345 đổi hạn sau khi duyệt, lớp 162346 thấy **Không áp dụng**. Đã thử nhận hai mục, hoàn tác về một việc ban đầu và lưu riêng một mục.
- [x] `node tests/teams.mjs` chạy đạt trên giao diện mô phỏng, gồm nhiều nguồn đồng thời, dừng từng tab và kết nối lại. Chưa xác minh tài khoản thật trong lần rà soát này.
- [x] Đối chiếu [README](../README.md) và [kịch bản demo](../DEMO.md) với luồng chính. Tệp trả lời riêng CP1 được Git bỏ qua. Chỉ dẫn nội bộ `AGENTS.md` và `.agents/` ở ngoài commit.

### Trước 15:10 · Chuẩn bị trình chiếu

- [ ] Chạy bản production trên máy trình chiếu. Mở đúng một tab [Radar](http://127.0.0.1:3030/), đặt lại ví dụ từng lớp, quay về 162345. Thử bàn phím, đọc chữ qua HDMI thật và chạy lại bằng ba tin mẫu khi mất mạng.
- [ ] Đọc thành tiếng cùng thao tác, ghi thời gian thực vào [DEMO.md](../DEMO.md). Dừng phần trình bày ở 5:00, tập hỏi đáp riêng 2 phút. Cả hai phần hiện chưa đo.
- [ ] Khuyến nghị quay video dự phòng 1–2 phút từ cùng bản demo. Chỉ dùng tin tự tạo, nói rõ nguồn mô phỏng và việc ba dòng demo dùng quy tắc, Gemini là tùy chọn cho một dòng.

### Trước 15:30 · Đội tự hoàn tất và xác nhận

- [ ] Đối chiếu tên đội, mô tả, `AI Usage` và `Pre-existing Code & Templates` với mẫu BTC. Kiểm tra `git status --short`, tệp môi trường, khóa và dữ liệu riêng trước khi công khai.
- [ ] Người có quyền đẩy bản chốt lên repo của đội. Mở repo trong cửa sổ ẩn danh, kiểm tra README, tài liệu và so sánh SHA commit trên GitHub với `git rev-parse HEAD`. Không ghi đè lịch sử.
- [ ] Đội gửi form CP3, lưu xác nhận và kiểm tra đủ CP1, CP2, CP3 trước **15:30**. BTC chỉ chấm commit cuối trước 15:30 dù form đóng lúc 15:35. Dùng đúng bản đã nộp khi trình chiếu.

- [x] 0.5.0 lưu từng nguồn trong Chrome, xin quyền theo trang, khôi phục khi mở Radar cá nhân và kiểm tra tên nhóm. Xem extension/popup.js, extension/relay.js và tests/teams.mjs.
