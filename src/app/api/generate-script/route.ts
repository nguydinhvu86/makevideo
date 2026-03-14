import { NextResponse } from "next/server";
import axios from "axios";
import https from "https";

export async function POST(req: Request) {
    try {
        const { keyword } = await req.json();

        if (!keyword) {
            return NextResponse.json(
                { error: "Vui lòng cung cấp từ khóa" },
                { status: 400 }
            );
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { error: "Hệ thống chưa cấu hình khóa GEMINI_API_KEY. Vui lòng thiết lập biến môi trường." },
                { status: 500 }
            );
        }

        const prompt = `Bạn là một chuyên gia viết kịch bản video marketing (Tiktok, Reels, Shorts). Hãy viết một kịch bản dạng chữ ĐỂ ĐỌC LÊN THÀNH TIẾNG ngắn gọn, hấp dẫn bán sản phẩm/dịch vụ có liên quan đến từ khóa: "${keyword}". 
    Độ dài: khoảng 70-130 từ. 
    Cấu trúc bài nói:
    1. Hook gây chú ý ngay lập tức.
    2. Nêu bật 1-2 ưu điểm/lợi ích cốt lõi.
    3. Call to action mạnh mẽ.
    
    QUAN TRỌNG: CHỈ TRẢ VỀ NỘI DUNG CHỮ ĐỂ MÁY ĐỌC (không có các dấu ngoặc vuông chứa hành động như [Mở đầu], [Nhạc nền chuyển cảnh], không có định dạng in đậm, in nghiêng). Hãy giữ giọng văn tự nhiên nhất để lồng tiếng.`;

        // Ép môi trường mạng Windows sử dụng chuẩn IPv4 tĩnh
        // Không dùng Fetch/SDK vì bị Next.js Override Proxy Undici gây lỗi Timeout 504
        const httpsAgent = new https.Agent({ family: 4, keepAlive: true });

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

        const response = await axios.post(
            url,
            {
                contents: [{ parts: [{ text: prompt }] }],
            },
            {
                httpsAgent: httpsAgent,
                timeout: 15000,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        const data = response.data;
        const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text || "";

        return NextResponse.json({ script: generatedText.trim() });

    } catch (error: any) {
        console.error("Axios API Error (Gemini):", error.message || error.code);

        if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
            return NextResponse.json(
                { error: "Kết nối Google bị quá hạn. Hãy kiểm tra mạng riêng của Webhost (VPN/1.1.1.1)." },
                { status: 504 }
            );
        }

        return NextResponse.json(
            { error: "Không thể nhận kịch bản từ AI do lỗi phân giải mạng cục bộ." },
            { status: 500 }
        );
    }
}
