# medibooking

MediBook là website đặt lịch khám cho bệnh nhân, bác sĩ và quản trị viên. Đây là lần xây dựng lại từ đặc tả của đồ án. Bản triển khai có sử dụng lại mã nguồn của MediBook cũ. Lịch sử Git ở đây ghi nhận thứ tự kiểm thử và tích hợp của lần xây dựng lại.

## Trình bày trước lớp

1. Mở [test case của tám đợt](verification/test_cases.json). Ví dụ AUTH07 quy định chỉ Admin được quản lý lịch làm việc. Ca có mã, vai trò, điều kiện, bước thử và kết quả mong đợi.
2. Mở [workflow](.github/workflows/ci_cd.yml). Commit khởi tạo chỉ kiểm tra tính đầy đủ của đặc tả. Trên nhánh nghiệp vụ, đẩy commit test trước rồi xem kết quả đỏ trên [Actions](https://github.com/DESCHILL/medibooking/actions). Tiếp theo đẩy code và đối chiếu lần chạy xanh trên cùng nhánh.
3. Trong PR xác thực, mở `backend/tests/rbac_test.js` để xem unit test gọi hàm phân quyền và `backend/tests/auth_test.js` để xem test HTTP. Chạy `npm ci`, `npm run test:unit`, `npm test` và `npm run build` tại thư mục gốc của nhánh đó, với Node 24.
4. Trong Actions, mở job **Kiem thu va build**, tải XML và artifact **medibook_frontend**. Job **Trien khai frontend demo** lấy artifact đó trên runner khác, phục vụ từ thư mục staging tạm và đối chiếu HTML, JS, CSS qua HTTP. Để trình bày frontend staging trên máy, chạy `py -3 scripts/stage_frontend.py frontend/dist --serve` sau khi build. Đây là bản giao diện tĩnh phục vụ demo. Chạy luồng đăng nhập đầy đủ cần backend và SQL Server.
5. Mở PR để xem diff, kết quả chạy và điều kiện merge áp dụng cho từng đợt. Hai check bắt buộc là kiểm thử/build và staging. Chủ repo chọn duyệt tự động theo CI, với số lượt duyệt người bắt buộc bằng 0. Mỗi lần bàn giao một đợt.
6. Mở [danh sách skill và README](docs/skills/README.md) để giải thích đầu vào, đầu ra và bằng chứng sử dụng.

## Phạm vi các nhánh nghiệp vụ

| Đợt | Phạm vi | Mã ca minh họa |
| --- | --- | --- |
| 1 | Đăng ký, đăng nhập, tài khoản hiện tại, đăng xuất, phân quyền | AUTH01–AUTH08 |
| 2 | Tra cứu bác sĩ, chuyên khoa | CAT01 |
| 3 | Hồ sơ bệnh nhân | PRO01 |
| 4 | Lịch làm việc, khung giờ | SCH01 |
| 5 | Đặt và hủy lịch | APT01–APT02 |
| 6 | Bác sĩ ghi, sửa và hoàn tất kết quả khám | DOC01–DOC02 |
| 7 | Quản trị, check in, xem và in kết quả | ADM01 |
| 8 | Kiểm thử tích hợp và bàn giao | REL01 |

Các ca của đợt sau là yêu cầu để triển khai tiếp. Test SQL chạy riêng với dữ liệu thử và cấu hình phù hợp. Kết quả CI của đợt 1 chỉ áp dụng cho phạm vi đã thực thi. Môi trường staging tồn tại trong thời gian job chạy. Chưa cấu hình hosting production.
