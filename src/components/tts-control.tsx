import { useState } from 'react';
import { Play, Loader2, Sparkles, Languages, Mic2, Wand2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function TtsControl() {
    const [text, setText] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);
    const [language, setLanguage] = useState('vi');
    const [voiceCode, setVoiceCode] = useState('vi-VN-Standard-A');
    const [keyword, setKeyword] = useState('');
    const [isWriting, setIsWriting] = useState(false);
    const [networkError, setNetworkError] = useState<string | null>(null);

    // Gọi AI tự động viết kịch bản
    const handleAutoWrite = async () => {
        if (!keyword) return;
        setIsWriting(true);
        setNetworkError(null);
        try {
            const res = await fetch('/api/generate-script', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ keyword })
            });
            const data = await res.json();
            if (res.ok && data.script) {
                setText(data.script);
            } else {
                if (res.status === 504 || res.status === 500) {
                    setNetworkError(data.error || 'Lỗi mạng: Không thể kết nối tới máy chủ AI.');
                } else {
                    alert(data.error || 'Lỗi khi tạo kịch bản từ AI.');
                }
            }
        } catch (error) {
            console.error(error);
            setNetworkError('Website bị treo kết nối tới Server. Vui lòng kiểm tra lại mạng nội bộ.');
        } finally {
            setIsWriting(false);
        }
    };

    const handleGenerate = async () => {
        if (!text) return;
        setIsGenerating(true);

        setNetworkError(null);
        try {
            const res = await fetch('/api/tts', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text, voiceCode })
            });
            const data = await res.json();

            if (res.ok && data.audioContent) {
                // Phát audio ngay trên trình duyệt từ base64
                const audioSrc = `data:audio/mp3;base64,${data.audioContent}`;
                const audio = new Audio(audioSrc);
                audio.play();
            } else {
                if (res.status === 504 || res.status === 500) {
                    setNetworkError(data.error || 'Lỗi mạng: Không thể lấy giọng đọc.');
                } else {
                    alert(data.error || 'Lỗi khi lấy giọng đọc AI.');
                }
            }
        } catch (error) {
            console.error(error);
            setNetworkError('Website bị treo kết nối tới Server.');
        } finally {
            setIsGenerating(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-card/40 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative">
            {/* Glow effects */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl pointer-events-none z-0" />

            <div className="p-6 border-b border-white/5 bg-white/5 flex items-center justify-between relative z-10">
                <h2 className="font-outfit font-semibold flex items-center gap-2 text-lg">
                    <Sparkles className="w-5 h-5 text-fuchsia-400" />
                    Soạn kịch bản & AI Voice
                </h2>
            </div>

            {/* Banner Lỗi Mạng Cục Bộ */}
            {networkError && (
                <div className="mx-6 mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 relative z-20 animate-in slide-in-from-top-2">
                    <p className="text-red-400 text-sm mb-2 font-medium">⚠️ {networkError}</p>
                    <div className="text-red-300text-xs space-y-1 mt-2 text-[13px] opacity-80 leading-relaxed">
                        <p><strong>Lý do:</strong> Môi trường Localhost (Máy tính hiện tại của bạn) đang dùng <span className="underline">nhà mạng có IPv6 bị lỗi giao tiếp Google</span>.</p>
                        <p><strong>Khắc phục tức thì:</strong> Hãy tắt app VPN (1.1.1.1/Warp/Nord) nếu có, hoặc vào Window đổi DNS Card mạng thành <code className="bg-black/30 px-1 rounded">8.8.8.8</code>.</p>
                        <p className="mt-2 pt-2 border-t border-red-500/10 block italic">Xem tệp: <strong className="text-white">FIX_LOI_MANG_API_GOOGLE.md</strong> nằm ngoài màn hình Code để xem hướng dẫn sửa lỗi máy bằng hình ảnh.</p>
                    </div>
                </div>
            )}

            <div className="p-6 flex-1 flex flex-col gap-6 relative z-10">
                {/* Ai Writer Section */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                        type="text"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        placeholder="Nhập từ khóa (vd: Mỹ phẩm thiên nhiên, Giảm cân...)"
                        className="flex-1 bg-black/30 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all placeholder:text-white/30"
                    />
                    <button
                        onClick={handleAutoWrite}
                        disabled={!keyword || isWriting}
                        className="bg-fuchsia-500/20 hover:bg-fuchsia-500/30 text-fuchsia-200 border border-fuchsia-500/30 px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
                    >
                        {isWriting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                        Tạo Kịch Bản AI
                    </button>
                </div>

                <div className="flex-1 flex flex-col gap-2 relative group">
                    <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Nhập kịch bản video marketing của bạn vào đây..."
                        className="w-full flex-1 bg-black/20 border border-white/5 rounded-2xl p-4 text-white placeholder:text-white/30 resize-none focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all min-h-[250px]"
                    />
                    <div className="absolute bottom-4 right-4 text-xs text-white/40 font-mono">
                        {text.length} ký tự
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white/70 flex items-center gap-2 mb-1">
                            <Languages className="w-4 h-4" /> Ngôn ngữ
                        </label>
                        <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm appearance-none focus:ring-2 focus:ring-fuchsia-500/50 outline-none transition-all"
                        >
                            <option value="vi">Tiếng Việt</option>
                            <option value="en">Tiếng Anh</option>
                            <option value="zh">Tiếng Hoa</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white/70 flex items-center gap-2 mb-1">
                            <Mic2 className="w-4 h-4" /> Giọng đọc AI
                        </label>
                        <select
                            value={voiceCode}
                            onChange={(e) => setVoiceCode(e.target.value)}
                            className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-sm appearance-none focus:ring-2 focus:ring-fuchsia-500/50 outline-none transition-all"
                        >
                            {language === 'vi' && (
                                <>
                                    <option value="vi-VN-Standard-A">Nữ - Miền Nam (Standard)</option>
                                    <option value="vi-VN-Standard-B">Nam - Miền Bắc (Standard)</option>
                                    <option value="vi-VN-Standard-C">Nữ - Miền Nam (Pro)</option>
                                    <option value="vi-VN-Standard-D">Nam - Miền Nam (Pro)</option>
                                </>
                            )}
                            {language === 'en' && (
                                <>
                                    <option value="en-US-Standard-A">English US - Male</option>
                                    <option value="en-US-Standard-B">English US - Female</option>
                                </>
                            )}
                            {language === 'zh' && (
                                <>
                                    <option value="cmn-CN-Standard-A">Chinese - Female</option>
                                    <option value="cmn-CN-Standard-B">Chinese - Male</option>
                                </>
                            )}
                        </select>
                    </div>
                </div>
            </div>

            <div className="p-6 bg-black/20 border-t border-white/5 flex gap-4">
                {/* Play Preview button (Tạo file MP3 Demo) */}
                <button
                    onClick={handleGenerate}
                    disabled={!text || isGenerating}
                    className="flex-1 rounded-xl bg-white text-black font-semibold py-3 px-6 hover:bg-white/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                    {isGenerating ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                        <>
                            <Play className="w-5 h-5 fill-black group-hover:scale-110 transition-transform" />
                            Tạo Audio Nghe Thử
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}
