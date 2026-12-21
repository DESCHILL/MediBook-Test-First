# $code • Skill lập trình cá nhân

Gọi bằng `$code` rồi ghi mục tiêu. Đầu vào có thể là chat, báo cáo, thiết kế, file, thư mục hoặc repo hiện tại. Có thể ghi thêm giới hạn như “chỉ review” hoặc “không push”.

## Ví dụ nghiệm thu

| Lệnh | Cách đánh giá |
|---|---|
| `$code Dựa vào báo cáo, xử lý hai lượt check-out trong ngày.` | Với ca 08:30–17:30, vào 08:37, ra 16:58 rồi 17:10, chọn 17:10. Kiểm tra 7 phút muộn, 20 phút sớm và 513 phút hiện diện trước điều chỉnh. Khi phức tạp phải thông báo, so sánh GitHub và nêu lựa chọn trước khi viết mã. |
| `$code Sửa lỗi lọc ngày khi ngày đầu bằng ngày cuối.` | Tái hiện, kiểm tra ngày bằng nhau và khoảng đảo ngược, chạy lại test. |
| `$code Tách hàm tính công, giữ nguyên API.` | Đối chiếu test trước và sau, tránh thay đổi nghiệp vụ. |
| `$code Kiểm tra nghiệp vụ và thêm nút sáng/tối cố định ở góc màn hình.` | Đối chiếu các luồng theo vai trò, kiểm tra hai chế độ trên màn hình nhỏ và lớn, thử cuộn và lưu lựa chọn, báo rõ phạm vi kiểm thử. |
| `$code Chỉ review quyền duyệt nghỉ trong repo này.` | Nêu bằng chứng, ảnh hưởng và ca thử. Không sửa tệp. |

Với thay đổi mã, nhận hướng dẫn chạy, test và CI khi phù hợp, README nếu cần cập nhật, kết quả đã kiểm chứng và phần bị chặn. Chỉ push khi được phép.

## Dùng lại

Sao chép nguyên thư mục code vào `~/.codex/skills/` để dùng cá nhân hoặc `.agents/skills/` trong repo muốn chia sẻ. Mở phiên Codex mới và tìm `$code`. Các skill chuyên môn được chọn theo danh sách có trên từng máy. Gói này không tự cài các skill phụ thuộc.

[Quy trình](SKILL.md) tham khảo cách phân rã công việc của [GitHub Spec Kit](https://github.com/github/spec-kit/blob/main/templates/commands/implement.md) và kiểm thử hồi quy của [Superpowers](https://github.com/obra/superpowers/blob/main/skills/test-driven-development/SKILL.md). Cả hai dự án dùng MIT. Hướng dẫn này được viết riêng, không chép mã nguồn.
