# Chuẩn đối chiếu Media-book

Nguồn mẫu là báo cáo đã sửa `bao_cao_lan_3_da_cap_nhat.docx`, phần II, đề tài website đặt lịch khám trực tuyến. Dùng cấu trúc dưới đây cho các dự án khác và thay nghiệp vụ bằng nội dung thực tế của từng báo cáo.

| Loại | Vị trí trong mẫu | Nội dung cần đối chiếu |
| --- | --- | --- |
| Use Case | II.3.1–3.3 có 3 hình theo nhóm vai trò. II.3.4 có 27 đặc tả UC01–UC27. | Ranh giới hệ thống, tác nhân, quyền và mục tiêu. Đặc tả cần khớp với hình về tác nhân, tiền điều kiện, kích hoạt, luồng chính, ngoại lệ, hậu điều kiện và quy tắc. |
| Activity | II.4.1–4.12 có 12 hình. | Điểm bắt đầu, thứ tự hành động, trách nhiệm, điều kiện rẽ nhánh, đường xử lý lỗi và kết thúc. |
| Sequence | II.5.1–5.15 có 15 hình. | Các bên tương tác, thứ tự yêu cầu và phản hồi, xử lý dữ liệu, nhánh thành công và thất bại. |

Ba loại sơ đồ đều cần có. Số lượng trên là số liệu của mẫu. Với từng dự án, xác định phạm vi bao phủ theo nghiệp vụ. Chẳng hạn trong mẫu, hủy lịch của Admin nằm ở II.4.4 và II.5.5, hủy lịch của bệnh nhân ở II.4.5 và II.5.4. Ghép theo số thứ tự sẽ đảo hai vai trò.

## Ví dụ đọc UC09

Bệnh nhân đã đăng nhập → chọn khung giờ tương lai → hệ thống khóa khung giờ và kiểm tra lại sức chứa → tạo lịch ở trạng thái Đã đặt, cập nhật số chỗ → xác nhận giao dịch và hiển thị lịch. Nếu vừa hết chỗ, hệ thống hoàn tác và tải lại khung giờ. Nếu ghi dữ liệu lỗi, cả lịch và số chỗ phải được hoàn tác.

Đối chiếu đặc tả UC09 với hình nhóm bệnh nhân ở II.3.1, Activity II.4.3 và Sequence II.5.3. Khi rà soát, kiểm tra nhánh hai người cùng chọn khung giờ chỉ còn một chỗ. Kết quả mong đợi là chỉ một lịch được tạo. Sự hiện diện của hình chưa đủ để kết luận nhánh này đã được vẽ.
