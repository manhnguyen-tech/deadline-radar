import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "./globals.css";

export const metadata = {
  title: "Deadline Radar · HUST",
  description: "Tìm hạn đúng lớp và kiểm tra từng thay đổi trước khi lưu lịch."
};

export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="vi" suppressHydrationWarning><body>{children}</body></html>;
}
