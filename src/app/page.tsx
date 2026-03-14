'use client';

import { TtsControl } from '@/components/tts-control';
import { VideoStudio } from '@/components/video-studio';

export default function Home() {
  return (
    <div className="flex-1 container mx-auto px-4 py-8">
      {/* Tiêu đề chính gây Wow */}
      <div className="mb-10 text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-outfit font-extrabold tracking-tight">
          Sáng tạo <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">Video Marketing</span>
          <br className="hidden md:block" />
          <span className="text-white/90"> trong nháy mắt.</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Viết kịch bản, chọn giọng đọc AI chuẩn Studio, và bắt đầu quay video ngay trên trình duyệt. Thu hút hàng triệu lượt xem chưa bao giờ dễ dàng đến thế!
        </p>
      </div>

      {/* Main Workspace: 2 cột */}
      <div className="grid lg:grid-cols-2 gap-8 h-full min-h-[600px]">
        {/* Cột trái: Cấu hình kịch bản và Giọng đọc */}
        <section className="flex flex-col gap-6 relative">
          <div className="absolute -inset-4 bg-gradient-to-b from-violet-500/10 to-transparent blur-3xl rounded-[3rem] -z-10 pointer-events-none" />
          <TtsControl />
        </section>

        {/* Cột phải: Video Studio & Máy nhắc chữ */}
        <section className="flex flex-col relative h-full">
          <div className="absolute -inset-4 bg-gradient-to-b from-fuchsia-500/10 to-transparent blur-3xl rounded-[3rem] -z-10 pointer-events-none" />
          <VideoStudio />
        </section>
      </div>
    </div>
  );
}
