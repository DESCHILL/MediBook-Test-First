# API hồ sơ bác sĩ và quản trị

Các API riêng kiểm tra JWT, phiên đăng nhập thực, trạng thái tài khoản và vai trò trong database. Phản hồi riêng dùng Cache-Control no-store. Các thao tác thay đổi yêu cầu JSON và kiểm tra Origin; tải ảnh dùng image/png hoặc image/jpeg.

| Phương thức | Đường dẫn | Vai trò | Nội dung |
| --- | --- | --- | --- |
| GET | /api/profile | BENH_NHAN | Hồ sơ của tài khoản hiện tại |
| PUT | /api/profile | BENH_NHAN | ho_ten, so_dien_thoai, ngay_sinh, gioi_tinh, dia_chi |
| GET | /api/doctor/appointments | BAC_SI | Lịch và bệnh nhân do bác sĩ phụ trách |
| POST | /api/doctor/appointments/:id/result | BAC_SI | noi_dung từ 1–4000 ký tự; trả 204 |
| GET | /api/admin/dashboard | ADMIN | Số bác sĩ, bệnh nhân, lịch hẹn |
| GET | /api/admin/appointments | ADMIN | Lịch toàn hệ thống |
| POST | /api/admin/appointments/:id/cancel | ADMIN | Kiểm tra quyền riêng, điều kiện hủy; trả 204 |
| GET | /api/admin/doctors | ADMIN | Danh sách quản trị không có mật khẩu |
| POST | /api/admin/doctors | ADMIN | Tạo tài khoản và hồ sơ bác sĩ; trả 201 |
| GET | /api/admin/specialties | ADMIN | Chuyên khoa và số bác sĩ |
| POST | /api/admin/specialties | ADMIN | ten_chuyen_khoa, mo_ta, anh_dai_dien; trả 201 |
| PUT | /api/admin/specialties/:id | ADMIN | Cập nhật chuyên khoa |
| DELETE | /api/admin/specialties/:id | ADMIN | Chỉ xóa khi không có bác sĩ; trả 204 |
| GET | /api/admin/doctors/:doctor_id/schedules | ADMIN | Lịch làm việc |
| POST | /api/admin/doctors/:doctor_id/schedules | ADMIN | thu_trong_tuan 2–8, gio_bat_dau, gio_ket_thuc theo HH:mm và bước 30 phút |
| POST | /api/admin/doctors/:doctor_id/slots/generate | ADMIN | ngay_bat_dau YYYY-MM-DD, so_ngay 1–31 |
| POST | /api/uploads | ADMIN | Ảnh PNG/JPEG tối đa 2 MB; trả URL cục bộ |

Tạo bác sĩ nhận ho_ten, email, mat_khau, chuyen_khoa_id, bang_cap, kinh_nghiem, gioi_thieu, dia_chi_kham, anh_dai_dien, phi_kham. Mật khẩu do Admin nhập được kiểm tra và băm trước khi lưu, bác sĩ có thể đăng nhập không cần xác nhận email. Vai trò được ấn định BAC_SI trong Repository. Mật khẩu được băm bcrypt cost 12. Tên và email được kiểm tra; ảnh phải là URL /uploads do API tạo. Email trùng trả 409, chuyên khoa không hợp lệ trả 409.

Bác sĩ phụ trách lưu và sửa kết quả khi lịch ở trạng thái Đã check in. Thao tác hoàn tất riêng yêu cầu đã có kết quả và chuyển lịch sang Đã khám. Sau khi hoàn tất, kết quả chỉ được xem. Admin và bệnh nhân chỉ nhận nội dung kết quả sau khi lịch Đã khám.

Sinh slot đọc LichLamViec đang hoạt động, không phụ thuộc DATEFIRST của SQL Server, bỏ khung đã qua và kiểm tra khoảng chồng lấn với slot hiện có. Khóa bác sĩ tuần tự hóa các lần sinh cùng bác sĩ. Khoảng thời gian lưu theo giờ Việt Nam.

Ảnh lưu trong backend/uploads, tên UUID, không đưa lên Git. Vite proxy /uploads về Backend khi phát triển. Backend kiểm tra loại/chữ ký file và trả nosniff qua helmet. Chỉ dùng ảnh minh họa công khai cho demo.

Danh sách lịch của Admin hỗ trợ tham số tùy chọn `tu_ngay` và `den_ngay` theo YYYY-MM-DD, bao gồm cả hai ngày. Bỏ tham số để xem tất cả. Khoảng ngày sai hoặc đảo ngược trả 400.
Danh sách lịch của bác sĩ hỗ trợ cùng tham số `tu_ngay`, `den_ngay`; Backend luôn giới hạn theo tài khoản bác sĩ trong phiên. Trang lịch gửi khoảng tuần đang xem, danh sách bệnh nhân có thể tải toàn bộ lịch phụ trách.
