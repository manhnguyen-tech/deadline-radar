# Deadline Radar

> Trong [ví dụ ba tin nhắn](#thử-luồng-mẫu), sinh viên HUST chỉ cần duyệt một đề xuất đúng lớp để cập nhật lịch mà không phải nhập lại ngày giờ.

## Team

**Đội Damn · MiniHack 2026**

Các thành viên phụ trách phần trình bày và hỏi đáp tại CP3 như sau.

| Name | School | Role |
|---|---|---|
| Nguyễn Cảnh Thọ | Đại học Bách khoa Hà Nội (HUST) | Giới thiệu vấn đề và giải thích cách sinh viên kiểm tra tin theo lớp. |
| Nguyễn Quốc Mạnh | Đại học Bách khoa Hà Nội (HUST) | Demo luồng duyệt hạn, cập nhật lịch và hoàn tác. |
| Trần Trọng Đạt | Đại học Bách khoa Hà Nội (HUST) | Giải thích bộ lọc, cách đối chiếu hạn và tiện ích Chrome. |
| Vũ Mạnh Hùng | Đại học Bách khoa Hà Nội (HUST) | Trình bày kết quả kiểm thử, giới hạn và cách bảo vệ dữ liệu. |

## Problem

Sinh viên học cùng môn nhưng khác mã lớp có thể nhận cùng một thông báo gia hạn. Mỗi khi nhóm lớp có tin mới, sinh viên phải tìm lại tin gốc, kiểm tra mã lớp, so với hạn cũ rồi sửa lịch bằng tay. Đọc sót cụm “chỉ lớp 162345” có thể khiến sinh viên lớp 162346 nộp muộn.

## Solution

**Lọc tin theo lớp → Duyệt thay đổi hạn nộp → Cập nhật lịch.** Sinh viên dán nhiều tin cùng lúc. Radar tách tin ngoài lề, giữ riêng những câu cần xác minh như “tối mai” và đặt câu gốc cạnh hạn cũ, hạn mới để người dùng quyết định.

Trong [kịch bản demo](DEMO.md), hai lớp nhận cùng một tin gia hạn **Báo cáo tuần 3**. Các mốc dưới đây tính theo giờ Hà Nội.

| Lớp | Trước khi duyệt | Kết quả |
|---|---|---|
| 162345 | 17:00 ngày 06/01/2027 | Sau khi bấm **Cập nhật hạn**, lịch chuyển sang 20:00 ngày 08/01/2027 và vẫn chỉ có một báo cáo. |
| 162346 | 17:00 ngày 06/01/2027 | Radar ghi **Không áp dụng** và giữ hạn 17:00 ngày 06/01/2027. |

Đây là [tình huống tự tạo đã kiểm thử](tests/feed.spec.ts). Đội chưa đo thời gian tiết kiệm với người dùng thực tế.

## How to Run

Cần **Node.js 24** và **npm**. Mở terminal tại thư mục gốc của repo. Luồng dán tin mẫu chạy được mà không cần tệp `.env`, khóa API, tài khoản trường hay tiện ích.

```sh
npm ci
npm run build
npm start -- --port 3030
```

Gemini là tùy chọn. Để bật, sao chép [.env.example](.env.example) thành `.env.local`, điền `GEMINI_API_KEY` rồi khởi động lại máy chủ. Không đưa tệp chứa khóa lên Git.

```sh
cp .env.example .env.local
```

Mở một tab [Deadline Radar trên máy](http://127.0.0.1:3030/) và [thử ba tin mẫu](#thử-luồng-mẫu). Đây là bản chạy cục bộ. Đội chưa công bố đường dẫn triển khai trực tuyến.

Để phát triển, chạy `npm run dev -- --port 3030` sau `npm ci`. Dừng máy chủ cũ trước khi chuyển chế độ. [Tiện ích Chrome](#thử-teams-web-trên-chrome) chỉ kết nối với đúng địa chỉ trên.

## Tech Stack

| Thành phần | Công nghệ và cách dùng |
|---|---|
| Frontend | Next.js, React và TypeScript hiển thị bản tin, bảng duyệt và lịch tháng. |
| Backend và hosting | Máy chủ Next.js chạy trên máy trình diễn. Trình duyệt [đọc tin](lib/extract.ts) và [đối chiếu hạn](lib/match.ts) theo quy tắc. Khi người dùng chọn Gemini, [route API](app/api/extract/route.ts) trên máy chủ gọi Gemini và giữ khóa ở phía máy chủ. |
| Database | [localStorage](lib/storage.ts) lưu hồ sơ và lịch trên trình duyệt. Không có cơ sở dữ liệu từ xa. |
| Công nghệ Google | [Tiện ích Google Chrome Manifest V3](extension/manifest.json) dùng `activeTab` và `scripting` để nhập tin từ tab người dùng chọn. [Gemini API](https://ai.google.dev/gemini-api/docs) với mô hình `gemini-3.1-flash-lite` trích tên môn và việc cần nộp khi người dùng chọn. |

## AI Usage (MANDATORY)

| Tool | Used for |
|---|---|
| OpenAI Codex | Hỗ trợ lập kế hoạch, xây dựng giao diện, viết bộ lọc theo lớp, xử lý hạn trùng và xung đột, duyệt từng mục, nhận hàng loạt và hoàn tác. |
| OpenAI Codex | Hỗ trợ viết tiện ích cho Teams, Messenger, Outlook và các cổng trường, nhập lịch thi FAMI, tự mở nguồn đã lưu, theo dõi nhiều tab, tạo dữ liệu mẫu, kiểm thử trên Chrome, sửa lỗi và soạn tài liệu CP3. |
| Claude Code | Rà soát README theo mẫu của ban tổ chức, bổ sung hướng dẫn cấu hình Gemini và tệp `.env.example`. Viết hộp tải tiện ích Chrome và kiểm thử hộp này. |
| UI/UX Pro Max (bộ hướng dẫn dùng với Codex) | Hỗ trợ thiết kế và rà soát bố cục bản tin, bảng duyệt và lịch trên điện thoại và máy tính. |

**AI trong sản phẩm.** Mặc định Radar dùng quy tắc trên trình duyệt. Codex hỗ trợ tích hợp và kiểm thử [Gemini API](https://ai.google.dev/gemini-api/docs) qua [máy chủ Next.js](app/api/extract/route.ts). Cách đặt khóa nằm ở mục [How to Run](#how-to-run). Dán một dòng tối đa 500 ký tự có tên môn, mã lớp 4–7 chữ số, một ngày và một giờ cụ thể. Tích ô gửi Gemini rồi bấm **Phân tích**. Với lớp mẫu 162345, thử “Lớp 162345 môn Đồ án 2 nộp Bài tập số 5 trước 09:30 ngày 19/02/2027.” Gemini 3.1 Flash-Lite trích tên môn và việc cần nộp. Radar kiểm tra hai cụm có trong tin và đọc mã lớp, ngày, giờ bằng quy tắc. Nếu thiếu khóa, lỗi, quá 8 giây hoặc kết quả không hợp lệ, Radar dùng bộ đọc cục bộ. Kết quả có nhãn Gemini AI cần được đối chiếu vì AI có thể chọn sai cụm từ. Người dùng xem câu gốc rồi duyệt từng mục hoặc bấm **Nhận các mục rõ ràng**. Mục thiếu căn cứ và xung đột không được ghi hàng loạt. Có thể hoàn tác lần ghi gần nhất trong phiên đang mở.

## Pre-existing Code & Templates (MANDATORY)

- [Next.js](https://nextjs.org/), [React và React DOM](https://react.dev/) cho trang và trạng thái giao diện. [TypeScript](https://www.typescriptlang.org/) và các gói @types cho kiểm tra kiểu.
- [Lucide React](https://lucide.dev/) cho SVG và [Be Vietnam Pro qua Fontsource](https://fontsource.org/fonts/be-vietnam-pro) cho chữ cục bộ. [Playwright Test](https://playwright.dev/) cho kiểm thử trên Chrome.
- Tiện ích Manifest V3 tự viết, dùng [activeTab](https://developer.chrome.com/docs/extensions/develop/concepts/activeTab) và [content scripts](https://developer.chrome.com/docs/extensions/develop/concepts/content-scripts). Tham khảo mô tả các thuộc tính HTML của tin nhắn trong [teams-browser](https://github.com/RyosukeMondo/teams-browser/blob/main/README.md), không dùng mã của dự án đó.
- Đội tự viết luồng xử lý, không dùng bộ khung có sẵn chức năng cốt lõi hay bộ giao diện dựng sẵn. Xem phiên bản thư viện trong [package-lock.json](package-lock.json).
- [FAMI kỳ 2026.2](https://fami.hust.edu.vn/thong-bao-sinh-vien/2026-2-trien-khai-cong-tac-dang-ky-nguyen-vong-thuc-hien-cac-hoc-phan-do-an-thuc-tap-ky-2026-2/) là nguồn cho bản rút gọn có hai câu trích về đăng ký và duyệt. Mã lớp, hồ sơ, báo cáo và gia hạn là giả lập.

## Data & Responsibility

- **Nguồn dữ liệu.** [Hai lớp mẫu](fixtures/demo.ts), báo cáo và tin gia hạn do đội tự tạo. Ví dụ đăng ký Đồ án 2 rút gọn từ bài công khai của FAMI. [Mẫu lịch thi](fixtures/sohoa.ts) giữ ngày giờ quan sát trên cổng trường và thay mã lớp. Ví dụ có nhãn **Dữ liệu mẫu** dùng kết quả trích sẵn. Khi dán ba dòng bên dưới, Radar phân tích trực tiếp.
- **Dữ liệu cá nhân.** Chỉ nhập nội dung được phép chia sẻ. Xóa thông tin riêng trước khi dán vì câu gốc được lưu cùng hạn trên trình duyệt và có thể chứa cả dòng tin. Tiện ích chỉ theo dõi các tab người dùng bật. Chỉ khi tích ô Gemini, toàn bộ dòng tin có thể được gửi tới Google qua máy chủ. Tự xóa tên và thông tin riêng trước khi gửi. Bộ lọc không nhận diện được mọi dữ liệu cá nhân. Hồ sơ, lịch và tin từ tiện ích không gửi tới AI.
- **Giới hạn.** Cách viết tự do, mốc tương đối và thay đổi giao diện nguồn có thể khiến Radar bỏ sót tin. Kiểm tra thông báo gốc khi có nghi vấn. [Bộ thử tiện ích](tests/teams.mjs) dùng giao diện mô phỏng. Đội chưa kiểm chứng mọi nguồn trên tài khoản thật.

## What's Next

- Đo thời gian và số lần chọn sai hạn khi sinh viên làm cùng một bài thử bằng cách đọc tay và bằng Radar.
- Bổ sung ca kiểm thử cho các cách viết gia hạn khác nhau, nhất là tin thiếu ngày hoặc có nhiều mốc.

## Hướng dẫn chi tiết

[Thử luồng mẫu](#thử-luồng-mẫu) · [Cài tiện ích Chrome](#thử-teams-web-trên-chrome) · [Chạy kiểm thử](#dữ-liệu-và-kiểm-tra) · [Kịch bản demo](DEMO.md)

### Thử luồng mẫu

1. Chọn **Dùng hồ sơ mẫu** tại bảng **Lớp của tôi**. Chọn lớp mẫu 162345 và bấm biểu tượng mũi tên vòng **Đặt lại ví dụ** bên cạnh để có báo cáo tuần 3 hạn 17:00 ngày 06/01/2027.
2. Dán cả ba dòng dưới đây vào **Dán thông báo**, chọn **Phân tích**. Mở **Ngoài lề** để xem tin tìm bút. “Tối mai” nằm trong **Cần xác minh**, không tự đổi thành ngày giờ.

~~~text
Có ai nhặt được bút ở phòng học không?
Đồ án 2, chỉ lớp 162345, Báo cáo tuần 3 trên LMS, gia hạn từ 17:00 ngày 06/01/2027 đến 20:00 ngày 08/01/2027.
Hạn nộp bài tập số 5 dời sang tối mai nhé.
~~~

3. Chọn **Báo cáo tuần 3** trong bản tin. So sánh hai hạn, xem câu gốc và bấm **Cập nhật hạn**. Lịch còn đúng một việc, hạn mới 20:00 ngày 08/01/2027. Tải lại rồi bấm dấu ngoặc kép cạnh tên nguồn trong lịch để kiểm tra. Chuyển sang lớp 162346, bấm **Đặt lại ví dụ**, dán lại ba dòng và chọn **Phân tích**. Xem **Không áp dụng** và hạn 06/01.
   Khi có nhiều deadline đủ căn cứ, nút **Nhận các mục rõ ràng** ghi chúng trong một lần. Nếu cần thử lại, bấm **Hoàn tác** trong thông báo thành công. Mục **Cần xác minh** và xung đột vẫn phải duyệt riêng.
4. Trở về 162345. Trong **Ví dụ mẫu**, thử **Hai hạn mâu thuẫn** rồi **Phân tích**. Bỏ qua để giữ lịch. Thử **Đăng ký Đồ án 2**, mở **2 mốc bị loại** và kiểm tra hạn sinh viên 15:00 ngày 10/01/2027 trên eHUST. Các ví dụ chọn sẵn có nhãn **Dữ liệu mẫu**.

### Tự động và thủ công

| Tính năng | Ứng dụng tự làm | Sinh viên thao tác |
|---|---|---|
| Hồ sơ HUST | Mở lại hồ sơ đã lưu, phát hiện trùng mã lớp | Nhập hoặc sửa khóa, khoa, kỳ, học phần, mã lớp. Thêm, bỏ hoặc hoàn tác bỏ lớp |
| Teams Web và Messenger thử nghiệm | Lọc tin đang hiển thị, nhận tin mới, dừng khi phát hiện đổi nhóm | Cài tiện ích, bật từng nhóm trong tab riêng, giữ các tab mở, dừng khi muốn |
| FAMI Số hóa | Lọc lịch thi sắp tới theo kỳ và học phần, đối chiếu lịch đã lưu | Đăng nhập tại FAMI, mở Lịch thi, bấm Nhập lịch thi trong tiện ích Chrome và duyệt ở Radar |
| FAMI Số hóa, Quản lý đào tạo, eHUST | Gộp tin đăng lại và giữ liên kết đối chiếu | Theo dõi tab hoặc bấm Nhập thông báo |
| Outlook Web | Theo dõi trích đoạn Hộp thư đến | Bật theo dõi hoặc mở thư rồi bấm Nhập thư |
| Văn bản tự nhập | Tách từng dòng sau khi bấm phân tích | Bỏ dữ liệu riêng, dán và bấm Phân tích |
| Bản tin | Đọc theo quy tắc, lọc lớp, vai trò, tách tin cần xác minh, ngoài lề và không áp dụng | Mở xem lý do, đối chiếu câu gốc, xác minh tin chưa rõ |
| Hạn mới, gia hạn | Gộp trùng, so sánh hai hạn, chặn xung đột | Sửa ngày giờ, nơi thực hiện, duyệt từng việc hoặc bỏ qua |
| Nhận hàng loạt và hoàn tác | Chỉ đưa các đề xuất đủ căn cứ vào một lần ghi, giữ mục cần xác minh và xung đột | Bấm **Nhận các mục rõ ràng** khi có nhiều mục, hoặc tiếp tục duyệt từng việc. Có thể bấm **Hoàn tác** ngay sau khi ghi |
| Lịch tháng | Hạn đã lưu có viền liền, đề xuất chưa lưu có viền đứt. Mở tháng của hạn gần nhất khi vào lịch | Chọn nhãn giờ để xem chi tiết, bấm tên việc trong Deadline để tìm trên lịch |
| Lịch thay đổi | Giữ lần gia hạn mới nhất của từng việc kể từ bản cập nhật này, kể cả sau khi tải lại | Chọn Xem để tìm hạn mới. Đã biết bỏ đánh dấu và giữ cả hai mốc để đối chiếu |
| Demo | Tách dữ liệu hai lớp mẫu khỏi lịch cá nhân | Chọn hồ sơ, ví dụ mẫu và đặt lại từng lớp |

Thanh tổng quan đếm tin trong phiên sau khi gộp bài đăng từ các cổng. Trùng / rác gồm các bản lặp và tin ngoài lề. Đã đọc tính tin đã mở, kể cả các nguồn được mở cùng một đề xuất. Chờ duyệt tính số đề xuất đủ điều kiện duyệt. Trong lịch đếm việc đã lưu thuộc hồ sơ hiện tại ở tất cả các tháng. Các số này có thể giao nhau.

### Văn bản tự nhập

Mỗi dòng một tin, tối đa 6.000 ký tự mỗi lượt, bỏ qua dòng trắng. Lần phân tích mới thay phần tin dán trước đó. Nếu chỉ có một tin, ứng dụng mở bảng kiểm tra ngay. Với nhiều tin, chọn từng việc trong bản tin để duyệt. Esc giữ bản sửa trong phiên. Đổi đầu vào hoặc hồ sơ sẽ tính lại từ đầu. Ví dụ thêm việc cho lớp 162345, sau đó dán riêng tin gia hạn.

> Đồ án 2, lớp 162345, Bài tập số 5 trên LMS, hạn 09:30 ngày 19/02/2027

> Đồ án 2, lớp 162345, Bài tập số 5 trên LMS, gia hạn từ 09:30 ngày 19/02/2027 đến 15:00 ngày 21/02/2027

**Theo quy tắc** chỉ đọc bốn phần phân cách bằng dấu phẩy như trên. Bộ đọc tách nhãn “Thông báo”, “Nhắc hạn”, “Deadline” hoặc “Tin thử Radar” trước tên môn nếu có dấu hai chấm hoặc gạch ngang, và chấp nhận cả “hạn nộp”. Có thể bỏ nơi thực hiện hoặc ghi trên LMS, eHUST, Teams, Outlook, Zalo. Học phần khớp theo tên, mã lớp giữ cả số 0 đầu. Giờ Hà Nội. Cần giờ và ngày tuyệt đối. Chưa hỗ trợ nhiều việc trong một dòng, mốc tương đối và điều kiện nhóm. Với tin tự do, dấu hiệu về hạn chỉ giúp phân loại sơ bộ. Kiểm tra lại cả mục ngoài lề. **Dữ liệu mẫu** chỉ dùng khi chọn đúng ví dụ và chưa sửa nội dung. Radar không nhận thông tin đăng nhập của trường. Các nguồn được nhập bằng tiện ích Chrome hoặc dán tay. Không dùng Microsoft Graph.

### Cập nhật trực tiếp trên Chrome

Tải lại tiện ích 0.5.0 tại chrome://extensions. Lần đầu mở từng nguồn, bấm tiện ích, chọn **Tự mở và theo dõi khi vào Radar** và cấp quyền cho trang đó. Chrome lưu địa chỉ và tên nhóm nếu có trong bộ nhớ cục bộ của tiện ích. Dùng hồ sơ Chrome riêng, không dùng chung máy với tài khoản khác. Địa chỉ có chuỗi truy vấn và thư riêng lẻ không có lựa chọn lưu.

Khi mở lại đúng một tab http://127.0.0.1:3030/ với hồ sơ cá nhân, Radar dùng lại tab cùng địa chỉ trong cửa sổ đó hoặc mở tab nền. Radar chờ tối đa 20 giây để nhận diện trang, chỉ đọc chat nếu khớp cả địa chỉ và tên nhóm. Nếu cần, đăng nhập, mở đúng nhóm rồi tải lại Radar. Các nhóm dùng chung một địa chỉ chỉ lưu được một nhóm. Bấm tiện ích tại Radar để bỏ chọn nguồn cho lần sau. Có thể thu hồi quyền trang trong Chrome. Muốn dùng một lần, chọn **Theo dõi** tại nguồn.

 Radar hiện trạng thái, giờ kiểm tra và nút dừng riêng. Số báo tính từ lần bạn xóa số báo trước. Chọn **Bật thông báo Chrome** nếu muốn nhận cảnh báo khi Radar ở nền. Cảnh báo chỉ có số tin và số hạn cần duyệt. Việc lưu lịch vẫn cần xác nhận.

| Tab đang theo dõi | Phạm vi và tần suất |
|---|---|
| FAMI Số hóa | Thông báo, Lịch thi hoặc danh sách Thi LT, mỗi tab nền làm mới sau khoảng 5 phút. Danh sách Thi LT chỉ có tên chủ đề. Tab tài liệu theo dõi hạn khi trang thay đổi, không tự tải lại để tránh làm gián đoạn thi. |
| Quản lý đào tạo | Danh sách hoặc bài đang mở, khoảng 5 phút khi ở nền |
| eHUST | Chuông thông báo, khoảng 2 phút khi ở nền |
| Outlook | Tiêu đề và trích đoạn của tối đa 50 thư trong danh sách Hộp thư đến khi giao diện thay đổi. Mở riêng thư để nhập toàn văn. |
| Teams, Messenger | Tin hiển thị có dấu hiệu hạn khi chat thay đổi, mỗi nhóm một tab |
| Văn bản | Dán và bấm Phân tích như trước |

Các tab được theo dõi khi trang thay đổi. Chu kỳ trên là mục tiêu cho trang trường ở nền. Không tự tải lại khi có thao tác nhập liệu. Chrome có thể làm chậm hoặc tạm ngưng tab. Đổi URL, nhóm, hồ sơ, đóng tab hoặc tải lại Radar có thể ngắt kết nối. Khi đó đăng nhập lại nếu cần rồi bật lại theo dõi. Tiện ích không chạy khi Chrome đóng.

### Nhập tin từ các cổng trường và Outlook

Sau khi [cài tiện ích](#thử-teams-web-trên-chrome), mở đúng một tab Radar, lưu **hồ sơ cá nhân** và đóng bảng duyệt. Đăng nhập tại nguồn nếu cần. Trong tab nguồn, chờ nội dung hiện đầy đủ, bấm Radar rồi chọn **Nhập thông báo** hoặc **Nhập thư**. Bôi đen đoạn cần nhập trước khi mở tiện ích nếu giao diện không khớp, có nhiều thư đang mở hoặc muốn chỉ lấy một phần.

- [Quản lý đào tạo](https://e.hust.edu.vn/students/news) có danh sách trích đoạn và trang chi tiết. Đã thử bộ đọc trên danh sách công khai và một bài thật. Các đường dẫn con của mục news cũng mang nhãn Quản lý đào tạo.
- [eHUST](https://e.hust.edu.vn/students) và [FAMI Số hóa](https://fami.hust.edu.vn/sohoa) hỗ trợ các khối thông báo nhận diện được hoặc phần bôi đen. [Lịch thi](#nguồn-fami) có nút nhập riêng.
- [Outlook Web](https://outlook.office.com/mail/) khi bấm Nhập thư chỉ lấy nội dung thư đang mở hoặc phần đã chọn. Không tải cả hộp thư, tệp đính kèm hoặc liên kết riêng của thư.

Mỗi lượt tối đa 100 mục, mỗi mục tối đa 30.000 ký tự. Tin web và thư tích lũy trong phiên cho đến khi tải lại hoặc đổi hồ sơ. Mục **Thông báo** giữ tin chung. **Cần xác minh** giữ tin có dấu hiệu về hạn nhưng thiếu cấu trúc. Để phân tích riêng một dòng đúng mẫu trong bài dài, bôi đen dòng đó rồi nhập. Chỉ hạn đã duyệt và câu dẫn được lưu cùng hồ sơ.

Bài trùng tiêu đề và nội dung sau khi chuẩn hóa chữ hoa, chữ thường và khoảng trắng được gộp, giữ các liên kết nguồn. Toàn văn thay trích đoạn cùng bài trên Quản lý đào tạo nếu trích đoạn không có mốc khác cần giữ. Cùng việc, cùng lớp và cùng hạn chỉ cần duyệt một lần. Mốc hoặc nơi nộp mâu thuẫn cần đối chiếu. Chưa so khớp các bài viết lại bằng lời khác.

### Thử Teams Web trên Chrome

Chỉ dùng nhóm thử được phép, có sự đồng ý của thành viên và nội dung tự tạo. Nếu trường cấm tiện ích hoặc thu thập tự động, không bật. **Trong lần kiểm tra CP3, đội dùng hồ sơ Chrome tách biệt với giao diện mô phỏng, chưa xác minh trên tài khoản thật.** Bộ thử kiểm tra nhận tin, gộp tin trùng, theo dõi nhiều nguồn và dừng từng tab. Bản sao tạm của tiện ích có quyền truy cập các trang giả lập. Chế độ một lần dùng activeTab. Tự mở cần quyền truy cập lâu dài trên từng trang đã chọn.

1. Trong Chrome, mở `chrome://extensions`, bật **Chế độ dành cho nhà phát triển** → **Tải tiện ích đã giải nén** (Load unpacked) → chọn thư mục [extension](extension) chứa manifest.json. Hoặc bấm **Tải tiện ích** trong Radar ở **Lịch cá nhân**, giải nén rồi chọn thư mục `deadline-radar-extension`. Hộp này hiện khi Chrome trên máy tính chưa có tiện ích. Chrome không cho web tự cài. Ghim Deadline Radar. Khi sửa và commit thư mục `extension`, tạo lại ZIP bằng `git -c core.autocrlf=false archive -0 --format=zip --prefix=deadline-radar-extension/ -o public/deadline-radar-extension.zip HEAD:extension`.
2. Cùng hồ sơ Chrome, mở đúng một tab [Radar trên máy](http://127.0.0.1:3030/) sau khi cài. Nếu đã mở, tải lại. Chọn hồ sơ mẫu 162345 và đặt lại ví dụ trước khi kết nối.
3. Mở [Teams Web](https://teams.microsoft.com/) hoặc [Messenger](https://www.messenger.com/) ở tab khác, vào nhóm thử có ít nhất một tin đang hiển thị. Bấm biểu tượng Radar, kiểm tra đúng tên nhóm rồi chọn **Theo dõi nhóm này**. Nếu sai tên, đóng tiện ích. Không nhập tài khoản vào Radar.
4. Giữ cả hai tab và nhóm đang mở. Cho một tin thử có cấu trúc như dòng gia hạn ở trên xuất hiện trong nhóm. Bản tin tự nhận đề xuất **Teams Web** hoặc **Messenger**. Không cần dán vào Radar. Xem câu gốc rồi duyệt hoặc bỏ qua. **Dừng theo dõi** ở Radar hoặc trong tiện ích. Dừng sẽ giữ kết quả đã nhận trong phiên để xem lại. Có thể bật nhiều nhóm. Tin được giữ trong phiên Radar, lọc trùng theo nguồn và nội dung.

Tiện ích chỉ xét phần nội dung tin nhắn hiển thị lúc bật và khi giao diện thay đổi, bỏ qua tin ngoài lề không có dấu hiệu deadline. Giữ tối đa 500 tin chat gần nhất trong phiên, mỗi tin tối đa 6.000 ký tự. Không tự cuộn lấy lịch sử. Đổi nhóm, đổi hồ sơ hoặc đóng/tải lại tab sẽ ngắt phiên. Tab bị treo, tin bị ẩn, bố cục nhóm khác hoặc thay đổi có thể khiến tin bị bỏ sót hay dừng sớm. Nếu không nhận diện được nhóm, dùng bản dán tin. Không hỗ trợ cuộc họp, kênh lớp hoặc nhóm chạy ngầm khi đóng tab.

Đường truyền giữa các tab đã bật và Radar qua Chrome. Không gửi hội thoại sang máy chủ hoặc AI, không đọc cookie hay mật khẩu. Tin có dấu hiệu hạn có thể chứa thông tin cá nhân trong chính nội dung. Khi duyệt, câu dẫn được lưu cùng hạn. Dùng quy tắc như tin dán, câu tự do có thể cần xác minh.

### Nguồn FAMI

Trong **Thi LT**, mở lớp, chọn đúng chủ đề và kiểm tra tiêu đề đang hiển thị trước khi bấm **Nhập lịch thi LT**. Mỗi lượt nhập một chủ đề. Radar dùng kỳ trong hồ sơ và yêu cầu khớp duy nhất một lớp. “Đến trước ngày” là 00:00 đầu ngày đó theo giờ Hà Nội. Không lấy điểm.

Với eHUST, mở chuông, chờ danh sách tải rồi bấm **Nhập thông báo**.

1. Trong Chrome, tải [tiện ích](extension) theo bước 1 ở trên. Nếu đã cài bản Teams, mở `chrome://extensions`, bấm tải lại tiện ích và tải lại [Radar](http://127.0.0.1:3030/).
2. Mở một tab Radar, vào **Lịch cá nhân → Lớp của tôi**. Lưu đúng kỳ và học phần, ưu tiên điền mã HP. Kỳ 20261 trên FAMI tương ứng 2026.1 trong Radar. Dùng mã lớp **học** trong hồ sơ.
3. Cùng hồ sơ Chrome, đăng nhập trực tiếp trên [cổng số hóa](https://fami.hust.edu.vn/sohoa/), chọn [Lịch thi](https://fami.hust.edu.vn/sohoa/lich-thi). Khi các dòng cần nhập đã hiện, mở tiện ích Radar → **Nhập lịch thi**. Mỗi lần bấm chỉ đọc một lần, tối đa 100 dòng đang hiển thị. Đóng hộp thoại đang mở ở Radar trước khi nhập.
4. Quay lại Radar. Kiểm tra giờ bắt đầu, phòng nếu có, mã lớp **thi** và dòng nguồn. Duyệt từng việc rồi mới chuyển trang ở FAMI để nhập đợt khác. Lần nhập tiếp theo thay các dòng FAMI trong bản tin. Lịch đã lưu vẫn còn.

Chỉ lấy giờ thi trong tương lai theo giờ Hà Nội. Cần đúng kỳ và một mã học phần khớp duy nhất. Khi hồ sơ bỏ trống mã, chỉ nhận nếu tên khớp một lớp duy nhất. Mã lớp thi và mã lớp học được lưu riêng. Khi thiếu đợt thi, Radar ghi “Lịch thi”. Nếu thiếu cột, mở rộng cửa sổ FAMI và thử lại. Tiện ích chờ phản hồi từ Radar tối đa 4 giây. Nếu không nhập được, đối chiếu trên cổng trường trước khi dùng đường dán tay.

Đây là thay đổi sau CP2. Radar đã bỏ chức năng tự tải bài đăng công khai. **Ví dụ mẫu → Đăng ký Đồ án 2** là bản rút gọn ngoại tuyến của bài cũ. Tiện ích chỉ lấy các cột lịch thi trong trình duyệt, không đọc mật khẩu, cookie, điểm hay hồ sơ tài khoản, không gửi dữ liệu thi tới máy chủ hoặc AI.

### Dữ liệu và kiểm tra

- Bỏ thông tin cá nhân trước khi dán. Hồ sơ, hạn đã duyệt và câu dẫn được lưu tại localStorage theo địa chỉ trang. Với tin một dòng, câu dẫn có thể là cả dòng. Bản nháp chỉ ở bộ nhớ trang. Hai lớp mẫu có vùng lưu riêng. Đặt lại chỉ tác động đến lớp mẫu đang mở.
- Sau khi mở ứng dụng, việc phân tích theo quy tắc và duyệt không cần Internet. Lựa chọn Gemini cần Internet và khóa API. Để tải lại trang cần máy chủ cục bộ. Liên kết nguồn FAMI cần Internet.
- `npm test` chạy kiểm thử logic. Mở bản chạy trên cổng 3030, đặt `$env:RADAR_URL='http://127.0.0.1:3030'` trong PowerShell rồi chạy `npx playwright test --grep-invert Gemini` với Chrome đã cài. Để kiểm tra riêng với Gemini thật, cấu hình khóa như mục How to Run và chạy `npx playwright test gemini.spec.ts` khi có mạng. Nếu không đặt biến, bộ thử dùng cổng 3030.
- Chạy `npx playwright install chromium --no-shell` một lần, sau đó `node tests/teams.mjs` khi Radar đang ở cổng 3030. Bài thử mở Chrome for Testing với hồ sơ tách biệt và dùng ba cổng trường, Outlook, Teams và Messenger mô phỏng. [Bộ mẫu](fixtures/sohoa.ts) dùng ngày giờ quan sát trên cổng số hóa ngày 26/12/2026 với mã lớp giả lập.
- [Bộ ca](tests/cases.md) · [Kịch bản](DEMO.md) · [Sơ đồ CP2](output/cp2/luong.png) · [Kỹ thuật](output/cp2/ky-thuat.md)

### Gói tin thử ngoại tuyến

[Gói 16 tin và kết quả từng lượt](fixtures/radar-mau/README.md) do Codex soạn từ kịch bản thử và các mẫu FAMI của dự án. Các tin nhắn đều được viết lại, không chứa thư gốc hoặc thông tin cá nhân.
