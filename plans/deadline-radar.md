# Deadline Radar cho HUST — Kế hoạch triển khai

**Đã duyệt, đang triển khai.** Ngày 26/12/2026, giờ Hà Nội (UTC+7). Nếu vào phiên mới, đọc [AGENTS.md](../AGENTS.md), kiểm tra giờ và Git, rồi tiếp tục từ ô chưa hoàn thành. Mọi đường dẫn dự kiến tính từ gốc repo.

## 1. Mục tiêu và điều kiện hoàn thành

Một sinh viên Khoa Toán - Tin, Đại học Bách khoa Hà Nội, muốn biết **hạn nào áp dụng cho mình** khi một thông báo có nhiều đối tượng hoặc một lớp được gia hạn. Kết quả là một lịch cá nhân đúng công việc, đúng lớp, có bằng chứng và chỉ thay đổi sau khi sinh viên duyệt.

| Kiểm tra bắt buộc | Kết quả quan sát được |
|---|---|
| Thông báo đăng ký Đồ án 2 kỳ 2026.2 | Đề xuất đăng ký nguyện vọng giảng viên hướng dẫn trên eHUST với hạn 15:00 ngày 10/01/2027. Không tạo việc cho sinh viên từ hạn giảng viên duyệt ngày 12/01 hay hạn thực tập. |
| Gia hạn riêng trong thông báo tự tạo | Hồ sơ lớp 162345 thấy hạn cũ và mới cạnh nhau. Hồ sơ 162346 cùng học phần giữ nguyên lịch. |
| Kiểm soát thay đổi | Dán lặp không sinh bản sao. Bỏ qua, đóng bảng, lỗi mạng hay tin mâu thuẫn không ghi đè. Sửa đề xuất hợp lệ rồi xác nhận cập nhật đúng một mục, vẫn đúng khi tải lại. |
| Trung thực về khả năng xử lý | Phân biệt rõ kết quả mẫu, kết quả theo quy tắc và đề xuất từ Gemini. Phải thử văn bản mới chưa có trong mẫu trước khi tuyên bố hỗ trợ loại văn bản đó. |
| Sẵn sàng trình diễn | Chạy bản đã nộp trên laptop qua HDMI, kiểm tra bàn phím, điện thoại, mất mạng và khôi phục demo. Có số đo thực tế hoặc ghi “chưa đo”. |

## 2. Vị trí trong 5 phút trình bày và 2 phút hỏi đáp

| Mốc | Nội dung và thao tác | Tiêu chí chính |
|---|---|---|
| 0:00–0:30 | Đặt hai mốc 10/01 và 12/01 cạnh nhau. Hỏi sinh viên Đồ án 2 cần làm gì trước ngày nào. | Giải quyết đúng vấn đề 25% |
| 0:30–0:50 | Giới thiệu hồ sơ đã thiết lập và kết quả mong đợi trong hai câu. | Truyền đạt 10% |
| 0:50–1:45 | Dán thông báo FAMI, chỉ câu gốc, nơi thực hiện và lý do loại hạn của giảng viên. Xác nhận lưu. | Chức năng 30%, dễ dùng 15% |
| 1:45–2:45 | Chuyển sang bài tập mẫu đã lưu. Dán tin gia hạn riêng, so sánh hai mốc, xác nhận. Đối chiếu lớp còn lại. | Sáng tạo 15%, chức năng |
| 2:45–3:25 | Dán tin mâu thuẫn, chỉ cảnh báo và hạn đã lưu không đổi. | Công nghệ có trách nhiệm 5% |
| 3:25–4:10 | So sánh với đọc thủ công trên cùng dữ liệu. Chỉ rõ phần trích xuất, phần kiểm tra và quyền duyệt. | Giải quyết đúng vấn đề, sáng tạo |
| 4:10–4:40 | Báo số đo, điều kiện thử và giới hạn của phương thức đang dùng. | Trung thực, truyền đạt |
| 4:40–5:00 | Kết bằng câu trả lời cho tình huống đầu. Dành phần co giãn ở đây và dừng lúc 5:00. | Truyền đạt |
| 5:00–7:00 | Giám khảo hỏi. A trả lời về giao diện, B về AI và nhầm lớp, C về dữ liệu và cách đo. | Minh chứng theo câu hỏi |

Đây là phân bổ dự kiến, **chưa đo**. Khi bắt đầu làm luồng, C tạo `DEMO.md` với lời nói, thao tác, mốc giờ và phương án khi lỗi cho từng đoạn. Mọi thay đổi luồng phải cập nhật tệp này ngay trong cùng bước. Đo bằng đọc thành tiếng cùng thao tác thật, ghi thời điểm dừng pitch và tập riêng 2 phút hỏi đáp.

## 3. Hiện trạng và căn cứ

- [Proposal CP1](../output/pdf/Deadline-Radar-HUST-CP1.md) và [PDF một trang](../output/pdf/Deadline-Radar-HUST-CP1.pdf) đã có ở commit cục bộ `1e92279`. **Chưa có xác nhận nộp CP1.** [Quy tắc điều phối](../.agents/skills/minihack-2026/SKILL.md) và mục 0 của AGENTS.md quy định các hạn.
- Tại lúc khảo sát 09:03, chưa có ứng dụng, cấu hình dự án, dữ liệu mẫu, test, README, DEMO hoặc Git remote. Máy có Node 24.21.0 và npm 11.19.0. Đội xác nhận chưa có khóa Gemini. Không đưa khóa vào chat, tài liệu hoặc Git.
- [Thông báo FAMI kỳ 2026.2](https://fami.hust.edu.vn/thong-bao-sinh-vien/2026-2-trien-khai-cong-tac-dang-ky-nguyen-vong-thuc-hien-cac-hoc-phan-do-an-thuc-tap-ky-2026-2/) là căn cứ cho tình huống đăng ký. FAMI là nguồn thông báo, eHUST là nơi thực hiện. Mã lớp và gia hạn trong bài tập thứ hai đều tự tạo, tách khỏi quy định thật.
- [Hồ sơ BTC](https://www.canva.com/design/DAHdgOPTQlM/rH_T98mGnr-bhlZwDsKXIQ/view#7) yêu cầu đủ CP1, CP2, CP3 để xét giải. Tài liệu đã soạn và commit cục bộ chưa chứng minh đội đã nộp.

## 4. Quyết định và kiến trúc

**Phạm vi đề xuất CP1 đã cập nhật.** Sinh viên tắt thông báo nhóm và mở bản tin để duyệt hạn đúng lớp. Bốn nguồn đã chốt gồm FAMI công khai, Teams và Outlook khi được cấp quyền, Messenger qua đoạn chat sinh viên chọn dán. Bản chạy vẫn nhận từng tin theo mẫu, chưa có bản tin tự động hay kết nối trực tiếp. Bản CP1 mô tả mục tiêu, chưa thay đổi luồng demo.

**Bản triển khai hiện tại.** Website tiếng Việt cho HUST, nhập văn bản thủ công, một hồ sơ lưu trên trình duyệt, người dùng duyệt từng thay đổi. Ba thành viên làm cùng một sản phẩm. Bắt đầu bằng mẫu có nhãn, tích hợp Gemini sau khi có khóa. Không chờ API mới làm giao diện và đối chiếu.

**Kiến trúc đã duyệt.** Một ứng dụng Next.js và TypeScript, một trang, một đường xử lý phía máy chủ khi có Gemini. Không cần cơ sở dữ liệu, tài khoản HUST hoặc đồng bộ trực tiếp các nguồn. Chạy bản cục bộ trên máy demo, dùng tài nguyên hình ảnh và phông chữ cục bộ. Các tên tệp dưới đây là dự kiến.

| Thành phần | Trách nhiệm và ranh giới |
|---|---|
| `app/page.tsx`, `components/` | Nhận thao tác và hiển thị dữ liệu từ một kho trạng thái. Không tự quyết định hạn nào được thay. |
| `lib/domain.ts`, `lib/extract.ts` | Dùng chung cấu trúc đầu vào, kết quả và lỗi. Bộ đọc mẫu, bộ đọc theo quy tắc và Gemini đều tạo danh sách đề xuất cùng định dạng. |
| `app/api/extract/route.ts`, `lib/server/gemini.ts` | Chỉ nhánh AI gọi máy chủ. Nhận văn bản đã loại thông tin cá nhân và ngày gốc nếu có. Không gửi hồ sơ hay lịch đã lưu. Kiểm tra dạng dữ liệu, giới hạn độ dài, đặt thời hạn chờ 8 giây và hủy yêu cầu quá hạn. Không ghi log nội dung. |
| `lib/match.ts`, `lib/validate.ts` | Đối chiếu trích dẫn, vai trò, phạm vi, công việc, ngày giờ và hạn cũ bằng TypeScript. Chạy cùng quy tắc với mọi nguồn. Mô hình không được quyền ghi lịch. |
| `lib/store.ts`, `lib/storage.ts` | Bản trạng thái dùng chung là nguồn duy nhất cho hồ sơ và hạn đã duyệt. Đọc localStorage sau khi trang khởi tạo, ghi khi lưu hồ sơ hoặc xác nhận. Mọi danh sách và số đếm tính từ cùng trạng thái. |
| `fixtures/demo.ts`, `tests/` | Mẫu có đáp án và kết quả trích xuất lưu sẵn. Chỉ trả dữ liệu mẫu khi người dùng chọn mẫu phù hợp. Không tráo kết quả mẫu cho văn bản lạ khi API lỗi. |

**Luồng dữ liệu.** Dán văn bản → trích xuất → kiểm tra câu gốc → lọc đối tượng → so với lịch hiện tại → xem và sửa đề xuất → xác nhận → lưu → hiển thị lại. Hồ sơ thử dùng vùng lưu riêng. Nút “Đặt lại ví dụ” chỉ phục hồi bản mẫu, không đụng tới lịch cá nhân. Mỗi lần phân tích có mã yêu cầu riêng. Bỏ kết quả đến muộn nếu văn bản hoặc hồ sơ đã đổi. Trước khi ghi, đối chiếu lại với hạn hiện hành.

**Điểm quyết định về AI.** B kiểm tra tình trạng khóa lúc 10:45. Nếu có, dùng [Route Handler của Next.js](https://nextjs.org/docs/app/getting-started/route-handlers) để yêu cầu [đầu ra có cấu trúc của Gemini](https://ai.google.dev/gemini-api/docs/structured-output). Khóa chỉ ở `.env.local` phía server. Nếu chưa có, dành khung 10:45–11:25 cho bộ đọc văn bản cục bộ giới hạn ở mẫu câu có học phần, lớp, tên việc và hạn tuyệt đối rõ ràng. Ví dụ tự tạo “Đồ án 2, lớp 162345, báo cáo tuần 3, hạn 17:00 ngày 06/01/2027”. Thử thay mã lớp và ngày ngoài bộ mẫu. Câu không hỗ trợ phải báo rõ. Ưu tiên hoàn tất một nhánh hoạt động thật. Nếu đến 13:00 Gemini vẫn chưa kiểm chứng được, giữ nhánh cục bộ, nói rõ giới hạn trong README, DEMO và slide, không tuyên bố AI đang hoạt động. Không tự đăng ký dịch vụ hoặc phát sinh phí.

## 5. Luồng người dùng, giao diện và dữ liệu

### Ba trạng thái chính để vẽ CP2

1. **Thiết lập lần đầu.** Trên trang chính, mở bảng “Lớp của tôi”. Sinh viên chọn khóa, khoa, học phần và mã lớp. Cho phép thêm học phần cùng mã lớp tương ứng. Giữ mã dưới dạng chuỗi, chặn dòng trùng, không hỏi họ tên, MSSV hay mật khẩu. Nút chính “Lưu hồ sơ”. Những lần sau mở thẳng trang chính, có thể sửa hồ sơ.
2. **Trang chính.** Thanh trên gồm tên sản phẩm và lối vào hồ sơ. Vùng nổi bật là ô “Dán thông báo” và nút “Phân tích”. Nhắc bỏ thông tin riêng tư trước khi gửi, cho biết khi văn bản sẽ được gửi tới Gemini. Một liên kết phụ tải ví dụ có nhãn. Dưới đó là lịch đã xác nhận, gần nhất trước, mỗi dòng có việc, lớp, ngày giờ, nơi thực hiện. Khi trống, chỉ người dùng dán thông báo đầu tiên.
3. **Xem xét bên cạnh lịch.** Bảng bên phải lần lượt trình bày từng đề xuất. Trên điện thoại dùng bảng trượt từ dưới. Hiện nhãn nguồn xử lý, lý do khớp hoặc loại, mốc cũ và mới bằng chữ, trích dẫn nguyên văn, nơi thực hiện. Cho sửa trực tiếp trường hợp lệ hoặc bỏ qua. Nút chính “Lưu hạn” hoặc “Cập nhật hạn”. Khi lưu, dòng tương ứng đổi tại chỗ và được đánh dấu ngắn. Hiển thị lý do các mục bị loại trong phần thu gọn để giải thích mà không làm rối lịch.

**Bố cục và trạng thái.** A lưu hướng thiết kế duy nhất trong `design-system/MASTER.md`, dùng biến trong `app/globals.css`. Nền sáng, chữ đậm dễ chiếu, đỏ sẫm làm màu nhấn, một bộ SVG, tương phản tối thiểu 4.5:1. Không dựa riêng vào màu để phân biệt cũ và mới. Với màn hình rộng, bảng kết quả chiếm khoảng 40%, giữ lịch nhìn thấy được. Trên di động ưu tiên nội dung và nút xác nhận, không cuộn ngang.

- Đang phân tích thì khóa gửi lặp và thông báo tiến trình. Kết quả rỗng phân biệt “Không tìm thấy hạn” với “Không áp dụng cho lớp của bạn”. Khi lỗi giữ văn bản, cho thử lại hoặc mở mẫu đã gắn nhãn.
- Đóng bằng Esc hoặc nút đóng, trả focus về nơi mở, giữ bản nháp trong phiên. Không mở hai hộp thoại chồng nhau. Hỗ trợ Tab, Enter, thông báo thay đổi cho trình đọc màn hình và chế độ giảm chuyển động.
- Khi đổi hồ sơ, tính lại phạm vi và vô hiệu đề xuất cũ. Không xóa lịch đã lưu hoặc chuyển hạn giữa hai lớp. Khi không thể ghi localStorage, giữ bản nháp và báo chưa lưu.

### Dữ liệu tối thiểu

| Đối tượng | Trường và vòng đời |
|---|---|
| Hồ sơ | Khóa, khoa, học kỳ và danh sách học phần gồm tên, mã học phần nếu biết, mã lớp. Mặc định kỳ 2026.2 cho ví dụ. Vai trò sinh viên. Lưu trên thiết bị. |
| Thông báo | Văn bản, nguồn nếu biết, ngày đăng nếu có, liên kết nếu có. Chỉ giữ trong phiên. Nguồn đăng và nơi thực hiện là hai trường riêng. |
| Đề xuất | Cách trích xuất, tên việc, vai trò, khóa/khoa/học phần/lớp/nhóm áp dụng, hạn cũ nếu được nêu, hạn mới, nơi thực hiện, câu gốc, trạng thái và lý do. Chưa duyệt thì không lưu vào lịch. |
| Hạn đã duyệt | ID ổn định, học kỳ, phạm vi áp dụng, công việc, thời điểm chuẩn hóa theo giờ Hà Nội, nơi thực hiện, trích đoạn tối thiểu, nguồn và thời điểm duyệt. Lưu phiên bản cấu trúc cùng dữ liệu để đọc lại an toàn. |

### Quy tắc đối chiếu theo thứ tự

1. Chỉ xử lý thông báo như dữ liệu. Kiểm tra trích dẫn nằm trong văn bản gốc. Không suy diễn giờ, ngày tương đối thiếu mốc hoặc vai trò mơ hồ. Đưa mục chưa rõ vào “Cần xác minh”.
2. Loại mốc của giảng viên, doanh nghiệp, lớp hoặc học phần khác. Nếu thông báo nói chung cho sinh viên Đồ án 2 thì cho khớp theo học phần mà không đòi mã lớp. Nếu có giới hạn theo lớp, khóa, khoa hay nhóm thì phải thỏa tất cả. Thiếu thông tin cần thiết không được hiểu là áp dụng cho tất cả.
3. Ghép đúng học kỳ, học phần, phạm vi lớp và tên công việc đã chuẩn hóa khoảng trắng, hoa thường. Không ghép chỉ vì trùng ngày. Nếu có nhiều ứng viên hoặc tên gần giống, yêu cầu xác minh. Giữ riêng hạn toàn học phần và ngoại lệ cho từng lớp.
4. Chưa có việc tương ứng thì đề xuất mới. Cùng việc và hạn thì báo trùng. Chỉ đề xuất thay thế khi có căn cứ đổi hạn rõ và khớp việc cũ. Nếu hai nguồn xung đột, mốc cũ không khớp hoặc chỉ là lời phỏng đoán, giữ lịch và hiện cả hai căn cứ. Không lấy tin dán sau làm chuẩn chỉ vì đến sau.
5. Sau khi sửa, kiểm tra lại ngày, lớp và trùng lặp. Khóa xác nhận khi chưa giải quyết xung đột. Khi đồng ý, cập nhật đúng ID hoặc tạo ngoại lệ riêng cho lớp. Bấm đúp không tạo hai bản ghi.

## 6. Các bước triển khai và phân bổ thời gian

**Ba người trong đội.** A phụ trách giao diện và tích hợp trình duyệt. B phụ trách dữ liệu, đối chiếu, API và kiểm thử logic. C phụ trách hồ sơ, dữ liệu có đáp án, kiểm thử người dùng và trình bày. Đây là phân công thành viên, không kích hoạt thêm agent. C giữ bản chính README, DEMO và hồ sơ. A và B chuyển thông tin thay đổi cho C ngay trong từng bước.

**Cách thực hiện.** Khoảng 08:30–09:00 đã dành cho chọn vấn đề và soạn CP1. Mốc 09:00–09:15 dành cho rà soát và duyệt kế hoạch. Khi duyệt muộn, tính lại thời gian, giữ nguyên hạn BTC và các khoảng nộp. Các hàng dưới nối tiếp nhau, ba người có thể làm đồng thời trong một hàng. Không đưa giao diện chưa hoạt động vào bản chạy chung. Chỉ đánh dấu sau khi kiểm tra và ghi kết quả thực tế ngay tại bước đó. Giờ trưa 11:30–12:30 vẫn tính vào thời gian thi. Ưu tiên giữ người trực CP2.

| Giờ và thời lượng | Người, tệp và việc làm | Đồng bộ và kiểm tra trước khi chuyển bước |
|---|---|---|
| 09:15–09:45 (30 phút) | A khởi tạo Next.js tối thiểu tại gốc, giữ nguyên tài liệu, tạo `package.json`, khóa phiên bản, `app/layout.tsx`, `app/page.tsx`, hồ sơ và bộ token ở mục 5. B thống nhất `lib/domain.ts`, `.gitignore`, cặp hồ sơ mẫu. C rà PDF CP1, chuẩn bị biểu mẫu, xác định repo công khai của đội và mở `README.md`, `DEMO.md`. | A và B chốt cấu trúc dữ liệu trước khi tách việc. Trang mở được, nhập và xem hồ sơ, chặn mã lớp trùng. C kiểm tra đủ 7 mục, một trang, Git không chứa khóa. |
| 09:45–10:00 (15 phút) | C phụ trách nộp [PDF CP1](../output/pdf/Deadline-Radar-HUST-CP1.pdf) và lấy xác nhận. A hoàn tất `components/Profile.tsx`, `lib/storage.ts`. B soạn `fixtures/demo.ts` theo dữ liệu C đã đối chiếu. | Tải lại vẫn có hồ sơ. Xác minh hạn sinh viên và giảng viên khác nhau. C ghi trạng thái CP1 có bằng chứng, không đưa thông tin riêng lên repo. |
| 10:00–10:45 (45 phút) | A làm ô dán, lịch và bảng duyệt trong `components/NoticeInput.tsx`, `DeadlineList.tsx`, `ReviewPanel.tsx` và `lib/store.ts`. B nối mẫu FAMI vào `lib/extract.ts`, lọc vai trò trong `lib/match.ts`. C vẽ ba trạng thái CP2 và viết đoạn demo đầu. | Mốc chạy xuyên suốt đầu tiên. Chọn ví dụ, thấy nhãn “Dữ liệu mẫu”, loại hạn giảng viên, duyệt hạn sinh viên, tải lại vẫn đúng. Bỏ qua không ghi. |
| 10:45–11:25 (40 phút) | B thực hiện nhánh ở mục 4, chuẩn hóa kết quả qua `lib/validate.ts` và `lib/extract.ts`. A nối trạng thái chờ, lỗi, kết quả rỗng và sửa tại chỗ. C soạn tình huống mới ngoài mẫu và kế hoạch kỹ thuật CP2. | Dán văn bản mới có ngày khác, kiểm tra đúng ngày và nhãn thực tế. Thử văn bản trống, mất mạng, trả về sai cấu trúc. C cập nhật khai báo AI và thư viện. |
| 11:25–12:00 (35 phút) | B hoàn thiện `lib/match.ts` và `tests/match.test.ts` cho lớp, trùng, gia hạn và xung đột. A nối so sánh hạn cũ/mới với lịch. C đối chiếu hai hồ sơ mẫu, hoàn thiện `output/cp2/luong.png`. | Cùng tin, hai lớp cho kết quả khác nhau. Không sửa nhầm bài khác hoặc tạo bản sao. Cập nhật cả lịch, bảng duyệt, dữ liệu mẫu, sơ đồ và DEMO. |
| 12:00–12:15 (15 phút) | C đối chiếu sơ đồ với bản chạy và `output/cp2/ky-thuat.md`. A và B chạy lại luồng trên bản tích hợp, sửa lỗi cản trở. | Ảnh có 3 trạng thái và mũi tên duyệt, bỏ qua, xung đột. Kế hoạch kỹ thuật 3–5 dòng phản ánh đúng nhánh đang chạy. |
| 12:15–12:30 (15 phút) | C nộp CP2 và kiểm tra quyền xem ảnh. A, B giữ bản ổn định, ghi lỗi còn mở vào bước tương ứng trong tệp này. | Có xác nhận CP2 hoặc đánh dấu chưa xác minh. Đối chiếu lại CP1. |
| 12:30–13:00 (30 phút) | B thử Gemini nếu khóa đến muộn, giữ bộ đọc đã chạy và chốt nhánh dùng thật. A thêm chế độ demo tách riêng trong `lib/store.ts` và hoàn tất sửa đề xuất. C chạy thử đối chứng từ `tests/cases.md`. | Thử lỗi API và khôi phục trạng thái demo trong vài giây mà không xóa dữ liệu cá nhân. So khớp giao diện, nhãn, README, DEMO với nhánh đã chọn. |
| 13:00–13:30 (30 phút) | A sửa lỗi thao tác, B kiểm tra thời gian và phạm vi trong `lib/validate.ts`, C đo trên cùng bộ tình huống và soạn `output/cp3/Deadline-Radar.pptx`. | Chạy các ca bắt buộc bên dưới, ghi số liệu thật vào `DEMO.md` và đối chiếu slide. Kiểm tra không lộ khóa hoặc tin nhắn thô. |
| 13:30–14:06 (36 phút) | A tinh chỉnh `app/globals.css`, trạng thái focus và bảng di động. B kiểm tra bản build, lỗi console, timeout và tài nguyên ngoại tuyến. C rà 5–7 slide, README và kịch bản. | Thử lại luồng ở 390×844 và 1366×768, bàn phím và giảm chuyển động. Chốt tính năng lúc 14:06, giữ commit chạy được. |
| 14:06–14:40 (34 phút) | A và B chỉ sửa lỗi, trau chuốt và chạy lại các bước ảnh hưởng. C hoàn thiện hồ sơ CP3, thử mở repo, kiểm tra quyền, slide và mẫu BTC. | Chạy bản dựng sạch trên máy thuyết trình. Đối chiếu khai báo AI, thư viện, dữ liệu, quyền xem và phiên bản. Báo ngay nếu thiếu quyền push hoặc repo công khai. |
| 14:40–15:10 (30 phút) | C điều phối tập nói, bấm giờ và quay video dự phòng 1–2 phút. A thao tác demo qua HDMI, B thử mất mạng và xác minh mã commit. Đội đưa bản đã kiểm tra lên GitHub theo thẩm quyền. | Tập đủ 5 phút và 2 phút riêng, thử phát video cục bộ. Kiểm tra tên dự án, mô tả 1–2 câu, README, slide, liên kết repo và bản máy khớp GitHub. |
| 15:10–15:30 (20 phút) | C nộp CP3 ngay đầu khoảng này, xác minh cả ba lần nộp. A và B kiểm tra lại bản trình diễn, giữ nguyên lịch sử Git. | Cần có bằng chứng nộp và commit hợp lệ trước 15:30. 15:35 là lúc form đóng. Không trông chờ 5 phút này để bổ sung code. |

### Các mốc kiểm soát

- [x] **09:45** Bản đầu có hồ sơ, kho lịch và mẫu. Đã kiểm tra PDF CP1 một trang và đủ bảy mục trong bản nguồn. Chưa có Git remote hay bằng chứng nộp.
- [ ] **Trước 10:00** C xác nhận CP1.
- [x] **10:45** Hoàn tất sớm lúc 09:20. Chrome qua cả 1366×768 và 390×844 trong `tests/demo.spec.ts`, TypeScript đạt. Đã thử lưu hồ sơ, nhập trùng lớp, FAMI, bỏ qua, sửa nháp, Esc, duyệt, tải lại, hai lớp, xung đột và đặt lại mẫu. Chưa có khóa nên làm nhánh cục bộ trước, kiểm tra lại tình trạng khóa lúc 10:45.
- [x] **12:15** Đã có luồng mẫu và bộ đọc cục bộ. [Sơ đồ CP2](../output/cp2/luong.png) lấy từ ba màn hình Chrome của bản sản xuất, kèm [bốn dòng kỹ thuật](../output/cp2/ky-thuat.md). Chưa có mẫu biểu riêng của BTC để đối chiếu.
- [ ] **Trước 12:30** C xác nhận nộp CP2 và quyền xem.
- [ ] **13:00** Chốt khả năng trích xuất thực tế. **13:30** Có kết quả đo và bản ổn định.
- [ ] **14:06** Dừng thêm tính năng. **14:40** Kiểm thử toàn diện xong, ghi rõ phần chưa đạt.
- [ ] **15:10** Sẵn sàng nộp. Trước **15:30** đối chiếu GitHub, bản demo và bằng chứng CP1–CP3.

Sau từng phần đã kiểm tra, cập nhật thực trạng và đánh dấu bước tương ứng tại đây, commit cục bộ đúng phạm vi. Cập nhật README ngay khi dùng công cụ AI, thư viện hay mẫu mới. Agent không tự push, công khai repo, deploy, xóa dữ liệu hay nộp biểu mẫu. Không sửa lịch sử Git.

### Bằng chứng triển khai ngày 26/12

- [x] Bước 09:15–10:45 hoàn thành phần ứng dụng mẫu ở commit `f8e2ba3`. PDF CP1 một trang A4. Chưa xác minh người có quyền push.
- [x] Đã đối chiếu [biểu mẫu CP1](https://docs.google.com/forms/d/e/1FAIpQLSfLSXAfZhQqkrA4RvYq8eUqFEWzJ0HznH1V7eG9YY443rpFMA/viewform) với bản PDF một trang và soạn đủ bảy câu trả lời. Ví dụ FAMI có 3 mốc và 1 hạn cần duyệt, chưa đo thời gian. Tệp trả lời có email chỉ lưu cục bộ, ngoài Git. Chưa xác nhận nộp CP1.
- [x] Bước 10:45–12:15 hoàn thành sớm phần xử lý tại máy. Không thấy biến GEMINI_API_KEY hoặc .env.local khi kiểm tra. Mẫu đăng ký rút gọn theo FAMI, chỉ dùng khi chọn đúng ví dụ. Câu tự nhập theo cấu trúc ở [README](../README.md), một việc mỗi lần, mặc định kỳ đang chọn. Không có Route Handler hay kết nối AI ở nhánh này.
- [x] Đã làm sớm phần tách hồ sơ mẫu, sửa ngày và nơi thực hiện của bước 12:30–13:00. Ngày 26/12 lúc 09:27, bản sản xuất ở 127.0.0.1:3000 build đạt, 7/7 kiểm thử logic và 10/10 lượt kiểm thử Chrome đạt. Mỗi cỡ 390×844 và 1366×768 chạy 5 kịch bản gồm luồng mẫu, tin mới ngoại tuyến sau khi tải trang, lỗi ghi, xung đột hai tab và đổi hồ sơ khi đang xử lý. Thử Esc, Enter, trả focus và giảm chuyển động. Đây là kiểm thử phần mềm, không phải phép đo người dùng.
- [ ] Kiểm tra lại khóa lúc 10:45 theo lịch. Chưa thử API, timeout hoặc đầu ra Gemini sai cấu trúc. Chưa đo trước/sau, diễn tập HDMI, làm slide CP3 hoặc xác minh nộp. Tiếp tục theo các mốc còn mở.

### Bộ kiểm thử và phép đo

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

## 7. Rủi ro và cách xử lý

| Dấu hiệu | Hành động |
|---|---|
| Không có khóa hoặc dịch vụ chậm | Theo mốc 10:45 và 13:00 ở mục 4. Dùng kết quả lưu sẵn có nhãn cho đúng ví dụ. Với văn bản mới chỉ nhận phạm vi thực sự hỗ trợ. |
| Kết quả có vẻ hợp lý nhưng sai người, lớp hoặc ngày | Ưu tiên chặn ghi, hiện câu gốc. Không lấy mức tự tin của AI làm căn cứ duy nhất. Nếu không xác minh được, bỏ qua và giữ lịch. |
| Thao tác dán còn chậm hơn đọc | Đo cả luồng và xác định bước chậm. Rút bớt thao tác lặp, giữ quyền duyệt và công khai giới hạn nếu chưa cải thiện. |
| Lỗi kỹ thuật hoặc trễ mốc | Sau hai cách sửa không thành công, dừng vá để tìm nguyên nhân. Quá 15 phút chưa có hướng thì đề xuất cách đơn giản hơn. Cắt trau chuốt tùy chọn trước, xin duyệt nếu phải thay đổi chức năng chính. |
| Mạng hoặc máy chiếu hỏng | Dùng máy chủ cục bộ, tài nguyên tại máy và ví dụ đã ghi nhãn. Nếu vẫn lỗi, phát video dự phòng và công khai phần mô phỏng. |
| Chậm hồ sơ hoặc chưa có remote | C xác định người có quyền và repo của đội ngay trước CP1. Nếu thiếu CP1/CP2 thì bù trước CP3 theo FAQ. Không coi bản có trên máy là bản đã nộp. |

## 8. Để sau

Đăng nhập HUST, đọc tự động các nguồn chưa được cấp quyền, OCR ảnh, đồng bộ đa thiết bị, xuất lịch, thông báo đẩy, chatbot, quản lý điểm và huấn luyện mô hình. Không xây hệ thống phân quyền, cơ sở dữ liệu hay trang quản trị cho bản thi. Giữ một luồng cốt lõi.

## 9. Câu hỏi mở không cản trở triển khai

- Ai đảm nhận A, B, C và ai trình bày? Chốt trong đội trước khi chia việc, giữ phân công cá nhân ngoài repo.
- C xác minh liên kết repo, người có quyền push và biểu mẫu BTC. Ghi nhận trạng thái nộp từng mốc, không lưu thông tin nhạy cảm trong repo.
- B xác minh khi nào có khóa Gemini và quyền sử dụng. Không cần khóa để bắt đầu luồng mẫu. Nếu không có khóa thì theo nhánh đã nêu.
- C xác định laptop, trình duyệt và màn hình HDMI thực tế để tập lần cuối. Không gắn nhãn “đã đo” khi chưa có lần diễn tập thực tế.
