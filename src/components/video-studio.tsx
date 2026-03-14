'use client';

import { useState, useRef, useEffect } from 'react';
import { Camera, Square, Download, Settings2, Maximize2, Loader2, Video } from 'lucide-react';
import { cn } from '@/lib/utils';

export function VideoStudio({ scriptText = "Xin chào các bạn, hôm nay tôi sẽ giới thiệu một sản phẩm vô cùng tuyệt vời..." }: { scriptText?: string }) {
    const [isRecording, setIsRecording] = useState(false);
    const [hasRecorded, setHasRecorded] = useState(false);
    const [isReady, setIsReady] = useState(false);

    // Tham chiếu đến thẻ <video> HTML để gắn luồng (stream) của camera
    const videoRef = useRef<HTMLVideoElement>(null);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const chunksRef = useRef<Blob[]>([]);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);

    // Dọn dẹp stream khi unmount để không bị kẹt đèn Camera
    useEffect(() => {
        return () => {
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
            }
        };
    }, []);

    const handleToggleCamera = async () => {
        if (!isReady) {
            try {
                // Xin quyền truy cập Camera & Audio từ trình duyệt
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { width: 1280, height: 720, facingMode: "user" },
                    audio: true
                });

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                    videoRef.current.muted = true; // Phải mute local stream để tránh vọng âm loa ngoài (feedback)
                }

                setIsReady(true);
                setHasRecorded(false);
                setVideoUrl(null);
            } catch (err) {
                console.error("Lỗi khi mở camera:", err);
                alert("Không thể truy cập Camera/Microphone. Vui lòng cấp quyền trong trình duyệt trên thanh địa chỉ URL.");
            }
        } else {
            // Đóng camera
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
                videoRef.current.srcObject = null;
            }
            if (isRecording && mediaRecorderRef.current) {
                mediaRecorderRef.current.stop();
            }
            setIsRecording(false);
            setIsReady(false);
            setHasRecorded(false);
        }
    };

    const handleRecordToggle = () => {
        if (isRecording) {
            // Yêu cầu Dừng quay
            if (mediaRecorderRef.current) {
                mediaRecorderRef.current.stop();
            }
            setIsRecording(false);
            setHasRecorded(true);

            // Khi dừng quay tự động tắt camera để tiết kiệm tài nguyên
            if (videoRef.current && videoRef.current.srcObject) {
                const stream = videoRef.current.srcObject as MediaStream;
                stream.getTracks().forEach(track => track.stop());
                videoRef.current.srcObject = null;
                setIsReady(false);
            }
        } else {
            // Yêu cầu Bắt đầu quay
            if (!videoRef.current || !videoRef.current.srcObject) return;

            setVideoUrl(null);
            chunksRef.current = [];

            const stream = videoRef.current.srcObject as MediaStream;
            const mediaRecorder = new MediaRecorder(stream, {
                // Định dạng chuẩn hỗ trợ Chrome/Edge/Firefox
                mimeType: 'video/webm; codecs=vp9,opus'
            });

            mediaRecorder.ondataavailable = (event) => {
                if (event.data.size > 0) {
                    chunksRef.current.push(event.data);
                }
            };

            mediaRecorder.onstop = () => {
                const blob = new Blob(chunksRef.current, { type: 'video/webm' });
                // Tạo link nội bộ (tạm thời) cho trình duyệt xem và tải
                const url = URL.createObjectURL(blob);
                setVideoUrl(url);
            };

            mediaRecorderRef.current = mediaRecorder;
            mediaRecorder.start();
            setIsRecording(true);
            setHasRecorded(false);
        }
    };

    const handleDownload = () => {
        if (videoUrl) {
            const a = document.createElement('a');
            a.href = videoUrl;
            a.download = `AI_Video_Record_${new Date().toISOString().slice(0, 10)}.webm`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }
    };

    // Đóng xem lại (Bản ghi cũ) để chuẩn bị quay video mới
    const handleClosePreview = () => {
        setVideoUrl(null);
        setHasRecorded(false);
    };

    return (
        <div className="flex flex-col h-full bg-black/40 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative">
            {/* Header / Thanh trạng thái Studio */}
            <div className="p-4 border-b border-white/5 flex items-center justify-between bg-white/5 z-10">
                <div className="flex items-center gap-2">
                    <div className={cn("w-2 h-2 rounded-full", isRecording ? "bg-red-500 animate-pulse" : "bg-emerald-500")} />
                    <span className="text-sm font-medium text-white/80">
                        {isRecording ? "Đang Ghi Hình..." : "Studio Trực Tiếp"}
                    </span>
                </div>
                <div className="flex items-center gap-3">
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/70 hover:text-white">
                        <Settings2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-white/70 hover:text-white">
                        <Maximize2 className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Vùng Khung Hình (Video Capture) */}
            <div className="flex-1 relative bg-black/80 flex flex-col items-center justify-center p-4 overflow-hidden">
                {!isReady && !videoUrl ? (
                    // Trạng thái nghỉ (Chưa mở camera, chưa có video quay xong)
                    <div className="text-center space-y-4 z-10">
                        <div className="w-20 h-20 rounded-full border border-white/10 bg-white/5 flex items-center justify-center mx-auto mb-6 relative group cursor-pointer" onClick={handleToggleCamera}>
                            <Camera className="w-8 h-8 text-white/30 group-hover:text-fuchsia-400 transition-colors" />
                            <div className="absolute inset-0 rounded-full border border-fuchsia-400/0 group-hover:border-fuchsia-400/50 scale-110 transition-all opacity-0 group-hover:opacity-100" />
                        </div>
                        <p className="text-white/50 text-sm max-w-[250px]">
                            Hệ thống chờ quyền truy cập Camera để có thể bắt đầu thu hình.
                        </p>
                    </div>
                ) : (
                    // Trạng thái Camera Mở hoặc Có Bản Xem Trước
                    <div className="w-full h-full relative rounded-2xl overflow-hidden bg-black flex items-center justify-center border border-white/10">

                        {/* 1. Luồng truyền Video Đóng vai trò là gương chiếu */}
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            className={cn(
                                "w-full h-full object-cover transition-all",
                                !isReady ? "hidden" : "block",
                                isRecording ? "border border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.2)]" : ""
                            )}
                        />

                        {/* 2. Trình phát Video Xem lại ghi hình (Chỉ hiện khi tắt camera chụp và có link url) */}
                        {videoUrl && !isReady && (
                            <video
                                src={videoUrl}
                                controls
                                autoPlay
                                className="w-full h-full object-contain"
                            />
                        )}

                        {/* Nhãn gắn báo chế độ xem lại */}
                        {!isReady && videoUrl && (
                            <div className="absolute top-4 left-4 bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md border border-emerald-500/30">
                                Bản xem trước
                            </div>
                        )}
                    </div>
                )}

                {/* Máy Nhắc Chữ (Teleprompter) - Trượt Văn Bản Vớ Vẩn Khi Đang Quay */}
                {isReady && isRecording && (
                    <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md h-36 bg-black/60 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden z-20 pointer-events-none p-4 masked-overflow">
                        <div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-black/80 to-transparent z-10" />
                        <div className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-black/80 to-transparent z-10" />
                        <div className="animate-[scroll_15s_linear_infinite] px-2">
                            <p className="text-white/90 font-medium text-lg md:text-xl leading-relaxed text-center">
                                {scriptText}
                            </p>
                            <p className="text-white/40 mt-8 text-center text-sm">[ Kết Thúc Cuộn ]</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Thanh Điều Khiển Dưới Cùng */}
            <div className="p-6 bg-black/40 border-t border-white/5 flex flex-col gap-4 z-10">
                {!isReady && !videoUrl ? (
                    <button
                        onClick={handleToggleCamera}
                        className="w-full py-3.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-medium transition-colors flex items-center justify-center gap-2 shadow-lg shadow-violet-500/20"
                    >
                        <Video className="w-5 h-5" />
                        Khởi Động Camera Chuyên Nghiệp
                    </button>
                ) : (
                    <div className="flex items-center justify-between gap-4">
                        <button
                            onClick={videoUrl ? handleClosePreview : handleToggleCamera}
                            className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white font-medium transition-colors border border-white/10 text-sm"
                        >
                            {videoUrl ? "Quay Bản Khác" : "Tắt Camera"}
                        </button>

                        <button
                            onClick={handleRecordToggle}
                            disabled={!isReady && !isRecording}
                            className={cn(
                                "w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 shadow-xl",
                                !isReady && "opacity-0 invisible pointer-events-none",
                                isRecording
                                    ? "bg-red-500/20 shadow-red-500/50 hover:bg-red-500/30 scale-110"
                                    : "bg-white/10 hover:bg-white/20 ring-1 ring-white/20 hover:scale-105"
                            )}
                        >
                            <div className={cn(
                                "transition-all duration-300 flex items-center justify-center",
                                isRecording ? "w-6 h-6 bg-red-500 rounded-sm" : "w-12 h-12 bg-red-500 rounded-full shadow-lg"
                            )}>
                                {isRecording && <Square className="w-3 h-3 text-white/50" />}
                            </div>
                        </button>

                        <button
                            onClick={handleDownload}
                            disabled={!videoUrl || isRecording}
                            className="flex-1 py-3 rounded-xl bg-white text-black font-semibold transition-all disabled:opacity-20 disabled:cursor-not-allowed flex items-center justify-center gap-2 hover:bg-white/90 shadow-lg"
                        >
                            <Download className="w-4 h-4" /> Lưu Máy
                        </button>
                    </div>
                )}
            </div>

            {/* CSS tùy chỉnh cho hiệu ứng trượt mượt mà của Teleprompter */}
            <style jsx>{`
                .masked-overflow {
                    MASK-IMAGE: linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%);
                    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, black 20%, black 80%, transparent 100%);
                }
                @keyframes scroll {
                    0% { transform: translateY(100%); }
                    100% { transform: translateY(-100%); }
                }
            `}</style>
        </div>
    );
}
