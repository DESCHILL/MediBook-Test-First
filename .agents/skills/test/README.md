# Kiểm thử và CI/CD với $test

Ví dụ kết hợp công cụ trong chat

```text
$test Dùng Playwright kiểm tra đăng nhập, lưu bằng chứng và phân tích lỗi CI nếu có.
```

[Xem các skill hỗ trợ và điều kiện sử dụng](SKILL.md#chọn-công-cụ-hỗ-trợ). Trên máy khác, dùng `$skill-installer` để cài skill còn thiếu từ [OpenAI Skills](https://github.com/openai/skills/tree/main/skills/.curated). Các dịch vụ ngoài cần kết nối riêng.

Mở repo trong Codex. Dùng báo cáo phân tích, kết quả từ `$doc-bc`, mã nguồn hoặc yêu cầu trong chat. Nếu đã có test, skill rà phần còn thiếu và tiếp tục các ca đang chờ.

## Cách gọi

```text
$test Dựa vào báo cáo đính kèm, tạo CI và Test Case cho dự án chưa có code. Lưu các ca chờ triển khai.
```

```text
$test Đọc TEST-TODO.md, bổ sung unit test cho chức năng vừa viết, sửa lỗi và chạy lại. Đồng bộ bộ test lên nhánh đang làm.
```

```text
$test Rà CI/CD hiện có, kiểm tra khả năng lưu kết quả khi test thất bại và bổ sung phần còn thiếu.
```

## Ví dụ nghiệm thu

Giả sử đặc tả UC09 yêu cầu chỉ một người đặt được chỗ cuối. Hai người dùng đủ điều kiện cùng gửi yêu cầu cho một khung giờ còn một chỗ.

| Mã ca | Thao tác | Kết quả mong đợi | Kết quả thực tế | Trạng thái |
| --- | --- | --- | --- | --- |
| TC-UC09-01 | Gửi hai yêu cầu đặt chỗ đồng thời | Một yêu cầu thành công, yêu cầu kia nhận thông báo hết chỗ. Chỉ một lịch được lưu. | Chưa chạy | Chờ API và cơ sở dữ liệu thử |

Khi mới có báo cáo, CI có thể xác nhận mã ca hợp lệ và có trong danh sách chờ. Khi có API và cơ sở dữ liệu thử, gọi lại `$test` để triển khai kiểm thử đồng thời. Sau đó mỗi push sẽ chạy các test đã được kết nối với CI. Ca chờ trong Markdown cần được chuyển thành mã kiểm thử trước khi runner có thể chạy.

## Tệp và kết quả

- **TEST-PLAN.md** mô tả phạm vi, lệnh chạy và điều kiện môi trường. **tests/test-cases/** chứa ca thử Markdown.
- **TEST-TODO.md** ghi phần bị chặn và điều kiện để tiếp tục. **TEST-RESULTS.md** hoặc lịch sử hiện có ghi các lần chạy.
- **GitHub Actions** lưu kết quả theo từng lần chạy và thời hạn lưu artifact của repo. Khi đích GitHub và nhánh đã rõ, skill tự push bộ test trong phạm vi được phép. Triển khai thực tế cần xác định môi trường và quyền triển khai.

Tên tệp có thể theo quy ước hiện tại của dự án. [Đọc quy trình đầy đủ](SKILL.md)

## Ví dụ kiểm thử sau đối chiếu

```text
$test Dựa trên các sai lệch đã đối chiếu với báo cáo, viết test trước khi sửa nếu khả thi; kiểm tra luồng liên vai trò và báo riêng kết quả local, SQL, trình duyệt và CI.
```

Ví dụ với lịch khám: kiểm tra check-in, lưu kết quả, hoàn tất và quyền xem theo trạng thái; chỉ ghi đạt những ca thực sự đã chạy thành công.
