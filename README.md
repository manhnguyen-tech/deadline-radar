# Deadline Radar

Sinh viên HUST chọn lớp, dán thông báo và kiểm tra hạn phù hợp trước khi lưu. Lịch và hồ sơ ở trình duyệt trên thiết bị này.

## Chạy cục bộ

Dùng Node 24 và npm. Chạy `npm ci`, sau đó `npm run dev`. Mở http://127.0.0.1:3000. Khi trình diễn dùng `npm run build` rồi `npm start`.

## AI Usage

OpenAI Codex hỗ trợ lập kế hoạch, viết mã Next.js và TypeScript, tạo tình huống tự lập, kiểm thử và soạn tài liệu. Bản cục bộ chưa gọi Gemini. Kết quả cho ví dụ được soạn sẵn và gắn nhãn.

## Pre-existing Code & Templates

- [Next.js](https://nextjs.org/), [React và React DOM](https://react.dev/) cho trang và trạng thái giao diện. [TypeScript](https://www.typescriptlang.org/) và các gói @types cho kiểm tra kiểu.
- [Lucide React](https://lucide.dev/) cho SVG và [Be Vietnam Pro qua Fontsource](https://fontsource.org/fonts/be-vietnam-pro) cho chữ cục bộ. [Playwright Test](https://playwright.dev/) cho kiểm thử trên Chrome.
- Tự viết luồng xử lý, không dùng template sản phẩm. Phiên bản ghi trong package-lock.json.
- [FAMI kỳ 2026.2](https://fami.hust.edu.vn/thong-bao-sinh-vien/2026-2-trien-khai-cong-tac-dang-ky-nguyen-vong-thuc-hien-cac-hoc-phan-do-an-thuc-tap-ky-2026-2/) là nguồn cho bản rút gọn có hai câu trích về đăng ký và duyệt. Mã lớp, hồ sơ, báo cáo và gia hạn là giả lập.
