# Email thông báo đặt lịch

Khi bệnh nhân đặt lịch thành công, Backend tạo bản ghi BOOKING trong hàng đợi cùng transaction với lịch hẹn. Sau khi commit, worker nhận thư từ hàng đợi và gửi qua SMTP khi cấu hình đầy đủ. Lỗi SMTP không hoàn tác lịch hẹn.

Worker khóa thư bằng lease, thử lại khi gửi thất bại và chỉ hoàn tất bản ghi khi lease còn hợp lệ. Worker chỉ nhận thư BOOKING. Các bản ghi xác minh hoặc mời được tạo trước đó được giữ nguyên và không được worker gửi.

Đăng ký và đăng nhập không yêu cầu xác minh email. Admin tạo bác sĩ với mật khẩu được kiểm tra và băm trước khi ghi vào database. Mật khẩu không được trả lại qua API.

Cấu hình SMTP nằm trong backend/.env của môi trường chạy. Không cấu hình SMTP thì thư đặt lịch vẫn nằm trong hàng đợi. Không đưa mật khẩu SMTP, nội dung thư hoặc dữ liệu cá nhân thật vào Git.
