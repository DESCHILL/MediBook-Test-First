# Playwright trong medibooking

Đầu vào là địa chỉ frontend đã chạy và các đường dẫn nghiệp vụ. Mở từng trang bằng Edge, chờ request hoàn tất, đọc tiêu đề hiển thị và thu lỗi JavaScript. Lần kiểm tra bàn giao đã mở trang chủ, /bac_si, /dang_nhap và /lich_hen qua frontend ở cổng 5173. Dữ liệu danh mục được đọc qua backend kết nối SQL Server. Các thao tác ghi lịch được kiểm tra riêng với dữ liệu thử.

Ba phiên Edge độc lập cũng đã kiểm tra luồng Admin check in → bác sĩ lưu và sửa kết quả → chốt Đã khám → bệnh nhân xem và Admin mở bản in. Bản nháp được kiểm tra ở cả giao diện Admin lẫn bệnh nhân trước khi hoàn tất. Bài thử dùng database SQL riêng.
