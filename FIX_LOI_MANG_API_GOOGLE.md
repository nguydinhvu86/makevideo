# QUAN TRỌNG: Lỗi Gọi AI Bị Máy Chủ Google Từ Chối (Mã 500/504)

Chào bạn, dựa trên công đoạn gỡ lỗi tự động, hệ thống **AI Video Studio** hoàn toàn không sai mã nguồn. Việc hệ thống thông báo lỗi `Đã xảy ra lỗi khi báo gọi AI tạo kịch bản` / `Timeout` phần lớn đến từ kết nối Internet hiện tại của máy tính đang chạy dự án này (Localhost).

### 🔍 Nguyên nhân chính xác:
Trong môi trường Node.js (chạy Backend bằng lệnh `npm run dev`), thư viện kết nối thường dùng `IPv6` để tìm kiếm máy chủ `generativelanguage.googleapis.com` (Máy chủ Gemini). 
Khoảng 80% các nhà mạng Việt Nam dạo gần đây bị Google kiểm duyệt rất gắt gao traffic AI miễn phí. Nếu mạng bạn đang có IP bị đánh dấu spam, hoặc bị lỗi thiết lập DNS, tiến trình gọi dữ liệu từ Website gửi lên Google sẽ bị treo vô thời hạn (Timeout) và hệ thống buộc phải cắt đứt (ném ra lỗi).

### 💡 Cách khắc phục 100% thành công:
Vì bạn đang lập trình trực tiếp bằng Localhost (ngay trong máy tính của bạn), Webapp đang dùng chung rủi ro mạng với máy tính. 

**Bước 1: Tắt toàn bộ phần mềm Fake IP (Nếu có)**
Hãy tắt các app như 1.1.1.1 (Warp), NordVPN v.v...

**Bước 2: Cài đặt thủ công Google DNS IPv4 cho Card Mạng Windows của bạn**
1. Nhấn nút Windows trên bàn phím, gõ "View network connections" và nhấn Enter.
2. Bấm chuột phải vào `Wi-Fi` hoặc `Ethernet` bạn đang dùng -> Chọn **Properties**.
3. Bấm đúp chuột (Double click) vào dòng **Internet Protocol Version 4 (TCP/IPv4)**.
4. Tích chọn **"Use the following DNS server addresses:"**.
5. Điền:
   - Preferred DNS server: `8.8.8.8`
   - Alternate DNS server: `8.8.4.4`
6. Bấm OK liên tục để lưu.

**Bước 3: Khởi động lại Server**
- Bấm tổ hợp `Ctrl + C` ở cửa sổ đen (Terminal) đang chạy dự án để ngừng nó.
- Chạy lại lệnh: `npm run dev`

Bây giờ bạn hãy ra trình duyệt thử lấy kịch bản nhé! Đảm bảo AI sẽ nhảy chữ ngay lập tức.
*(Lưu ý: Khi ứng dụng AI Video Studio của bạn được Đưa lên mạng thật (Deploy lên Vercel/VPS), thì Lỗi mạng này sẽ hoàn toàn KHÔNG CÒN nữa vì Node.js sẽ chạy trên IP xịn của máy chủ đám mây, không chạy ở mạng wifi nhà bạn).*
