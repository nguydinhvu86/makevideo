import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Video } from "lucide-react";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "AI Video Studio",
  description: "Tạo Video Marketing từ Văn Bản kết hợp Giọng Đọc AI Cao Cấp",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/50 backdrop-blur-xl transition-all">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-gradient-to-br from-violet-500 to-fuchsia-600 p-2 rounded-xl text-white shadow-lg shadow-violet-500/20">
                  <Video className="w-5 h-5" />
                </div>
                <span className="font-outfit font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                  AI Video Studio
                </span>
              </div>
              <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
                <a href="#" className="hover:text-white transition-colors">Tính năng</a>
                <a href="#" className="hover:text-white transition-colors">Giọng đọc</a>
                <a href="#" className="hover:text-white transition-colors">Bảng giá</a>
              </nav>
            </div>
          </header>

          <main className="flex-1 flex flex-col">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
