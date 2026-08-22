import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OpenWave Music — творчество доступно каждому",
  description: "Открытая музыкальная платформа: слушай, смотри и поддерживай создателей напрямую.",
  openGraph: { title: "OpenWave Music", description: "Творчество доступно каждому", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "OpenWave Music", description: "Творчество доступно каждому", images: ["/og.png"] },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="ru"><body>{children}</body></html>; }
