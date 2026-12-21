# Đợt 1 · Xác thực và phân quyền

Mã và điều kiện được chốt trong [bảng test case](test_cases.json) trước commit triển khai. Một bài test có thể kiểm tra nhiều điều kiện bằng nhiều assertion.

| Mã | Cách thực thi | Dấu hiệu đạt |
| --- | --- | --- |
| AUTH01, AUTH02 | Đăng ký và đăng ký trùng trong [auth_test.js](../backend/tests/auth_test.js) | 201 rồi 409, mật khẩu được băm, phản hồi ẩn hash |
| AUTH03 | Gửi vai trò đặc quyền khi đăng ký | API trả 400 |
| AUTH04, AUTH05, AUTH06, AUTH08 | Đăng nhập và sử dụng phiên qua HTTP trong cùng bộ test | Cookie HttpOnly, sai thông tin trả 401, đăng xuất vô hiệu hóa JWT |
| AUTH07 | [Unit test RBAC](../backend/tests/rbac_test.js) gọi trực tiếp hàm phân quyền | Admin được quản lý lịch, bác sĩ và bệnh nhân bị từ chối |
| Hạ tầng | [Health test](../backend/tests/health_test.js) | Readiness phản ánh kết quả truy vấn database giả lập |
| Tích hợp SQL | [Test với SQL Server](../backend/tests/auth_database_test.js) | Hai yêu cầu đăng ký đồng thời tạo đúng một tài khoản |

Trong CI, Node dùng repository giả lập cho test HTTP. Test SQL được đánh dấu SKIP khi thiếu môi trường SQL thử. Để chạy riêng, dùng database thử đã tạo schema và migration, cấu hình backend/.env, đặt biến RUN_DATABASE_TESTS=true rồi chạy npm run test:database. Không đưa .env vào Git.

Để thầy xem quy trình, mở lần chạy của commit test đầu tiên và chỉ lỗi thiếu module ứng dụng, sau đó mở lần chạy cùng bộ test ở commit triển khai. Kết quả từng lần nằm trong Actions, gồm artifact JUnit.
