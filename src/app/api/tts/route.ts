import { NextResponse } from "next/server";
import axios from "axios";
import https from "https";

export async function POST(req: Request) {
    try {
        const { text, voiceCode } = await req.json();

        if (!text) {
            return NextResponse.json(
                { error: "Vui lòng cung cấp văn bản cần đọc" },
                { status: 400 }
            );
        }

        // Tách mã ngôn ngữ từ voiceCode (Ví dụ: "vi-VN-Standard-A" => "vi-VN", "cmn-CN-Standard-A" => "cmn-CN")
        const parts = voiceCode ? voiceCode.split("-") : ["vi", "VN"];
        const languageCode = parts.length >= 2 ? `${parts[0]}-${parts[1]}` : "vi-VN";
        const name = voiceCode || "vi-VN-Standard-A";

        // Google API Key for TTS (This is different from Gemini API, but under Google Cloud)
        // Người dùng nói dùng "của google hết", có thể dùng chung 1 khóa nếu khóa đó cấp đủ quền cloud,
        // hoặc khóa dành riêng cho Google Cloud TTS.
        const apiKey = process.env.GOOGLE_TTS_API_KEY || process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return NextResponse.json(
                { error: "Hệ thống chưa cấu hình GOOGLE_TTS_API_KEY. Vui lòng thiết lập biến môi trường." },
                { status: 500 }
            );
        }

        // Ép hệ thống dùng IPv4 để tránh treo kết nối Local Node.js -> Google
        const httpsAgent = new https.Agent({ family: 4, keepAlive: true });

        const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

        const payload = {
            input: { text },
            voice: { languageCode, name },
            audioConfig: { audioEncoding: "MP3" },
        };

        const response = await axios.post(
            url,
            payload,
            {
                httpsAgent: httpsAgent,
                timeout: 15000,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        const audioContent = response.data.audioContent || "";

        return NextResponse.json({ audioContent });

    } catch (error: any) {
        console.error("Axios API Error (Google TTS):", error.message || error.code);

        if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
            return NextResponse.json(
                { error: "Thời gian chờ gọi Âm thanh vượt quá 15s. DNS mạng bị chặn IPv6." },
                { status: 504 }
            );
        }

        return NextResponse.json(
            { error: "Không khởi tạo được Audio qua Server trung gian do chặn kết nối." },
            { status: 500 }
        );
    }
}
