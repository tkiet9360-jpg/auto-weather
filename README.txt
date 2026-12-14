AUTO WEATHER – BỘ KHUNG MÁY CHỦ RIÊNG

Yêu cầu: Node.js 18 trở lên.

Chạy thử trên máy tính:
1. Giải nén thư mục.
2. Mở Terminal/CMD tại thư mục dự án.
3. Chạy: npm install
4. Chạy: npm start
5. Mở http://localhost:3000

API:
GET  /api/status
POST /api/record-success
POST /api/reset

Quan trọng:
- Đây là bộ đếm demo của máy chủ riêng, không kết nối ZplayTogether.
- Nút "+ Ghi nhận 1 lượt" chỉ tăng bộ đếm nội bộ.
- Để ghi nhận lượt thời tiết thật, hệ thống của BẠN cần gọi POST /api/record-success
  sau khi dịch vụ thời tiết của bạn xác nhận sự kiện thành công.
- Trước khi đưa lên Internet, hãy thêm đăng nhập/ủy quyền cho các endpoint POST,
  giới hạn tần suất, HTTPS và cơ chế chống gửi lặp (idempotency).
- Không đưa mật khẩu, cookie phiên hoặc khóa API vào mã chạy trên trình duyệt.
