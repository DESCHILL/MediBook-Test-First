# API MediBook

Đợt 1 cung cấp đăng ký, đăng nhập, lấy tài khoản hiện tại, đăng xuất và middleware phân quyền. Frontend gọi các route trong backend/src/routes/auth_routes.js. Test HTTP dùng Supertest và repository trong bộ nhớ. Test SQL cần ODBC Driver 18, SQL Server và database thử riêng.

Tại thư mục gốc, chạy npm ci rồi npm run setup:auth để tạo cấu hình riêng của máy. Với database mới, chạy database/schema/01_create_medibook.sql và database/migrations/03_create_auth_sessions.sql theo thứ tự. Cấu hình backend/.env, chạy npm run check:database, sau đó chạy npm run dev:backend và npm run dev:frontend trong hai terminal. Frontend mở trên http://127.0.0.1:5173 và API sẵn sàng khi http://127.0.0.1:3000/api/health/ready trả 200.

Bản đầy đủ có route xác thực, tra cứu, hồ sơ, lịch hẹn, quản trị, bác sĩ và khung giờ trong src/routes. Với database mới cần chạy đủ migration 03, 04, 05 trước khi thử toàn bộ nghiệp vụ. Xem README ở thư mục gốc.
