# Quy trình phát triển phần mềm

Quy trình áp dụng cho dự án mới và các thay đổi tiếp theo. Từng đợt nghiệp vụ được thực hiện, kiểm thử và bàn giao theo thứ tự dưới đây. Nhóm có thể lặp lại các bước khi yêu cầu thay đổi.

## 1. Khảo sát và xác định mục tiêu

- Trao đổi với người dùng và các bên liên quan, khảo sát quy trình hiện tại, vấn đề, phạm vi và đối tượng sử dụng.
- Ghi mục tiêu, giới hạn, giả định, hệ thống liên quan, dữ liệu đầu vào và kết quả mong muốn. Phân biệt yêu cầu đã xác nhận với nội dung còn cần làm rõ.
- Ưu tiên nghiệp vụ theo giá trị, phụ thuộc, rủi ro và nguồn lực. Đầu ra là phạm vi dự án và danh sách câu hỏi đã được giải quyết hoặc theo dõi.

## 2. Phân tích yêu cầu và nghiệp vụ

- Xác định vai trò, quyền, chức năng, luồng chính, luồng thay thế, ngoại lệ và quy tắc dữ liệu. Ghi yêu cầu phi chức năng về hiệu năng, bảo mật, khả dụng và khả năng sử dụng.
- Với từng chức năng, mô tả điều kiện trước, dữ liệu vào, các bước, kết quả và tiêu chí nghiệm thu. Gắn mã yêu cầu để truy vết sang sơ đồ, API và test.
- Đối chiếu với người dùng, xử lý mâu thuẫn và chia thành các đợt hoặc issue có thể kiểm tra độc lập.

## 3. Thiết kế

- Vẽ sơ đồ phù hợp với dự án, chẳng hạn use case và activity cho nghiệp vụ, sequence cho tương tác, class cho cấu trúc và ERD cho dữ liệu. Ghi rõ bội số, trạng thái và quy tắc liên quan.
- Thiết kế kiến trúc, cơ sở dữ liệu, migration, quyền, xử lý lỗi và giao diện. Tạo wireframe hoặc prototype cho các luồng quan trọng.
- Thiết kế hợp đồng API gồm đường dẫn, phương thức, quyền, dữ liệu vào, phản hồi và lỗi. Đối chiếu sơ đồ, dữ liệu và API với yêu cầu, sửa điểm chưa thống nhất trước khi phát triển.

## 4. Thiết lập kiểm thử và CI/CD trước code

- Lập kế hoạch kiểm thử, dữ liệu thử và môi trường. Viết test case có mã, vai trò, tiền điều kiện, bước thực hiện, kết quả mong đợi và liên kết yêu cầu.
- Viết unit test và test hợp đồng cho phạm vi đã xác định. Ghi rõ trường hợp chưa có code hoặc môi trường và theo dõi đến khi có thể chạy. Với test-first, lưu test trước, xác nhận test thất bại đúng lý do rồi triển khai.
- Thiết lập pipeline tự động cài phụ thuộc theo lockfile, kiểm tra test và build, lưu kết quả, artifact và trạng thái lỗi. Cấu hình môi trường staging, điều kiện triển khai và kế hoạch rollback phù hợp.
- CI chỉ được coi là kiểm thử phạm vi thực sự chạy. CD phải được xác nhận bằng lần triển khai và kiểm tra môi trường đích.

## 5. Triển khai từng nghiệp vụ

- Tạo nhánh cho từng issue từ phiên bản nền phù hợp. Hoàn thiện schema và migration, repository, service, controller, API rồi kết nối giao diện theo hợp đồng đã thống nhất.
- Xử lý xác thực, phân quyền, kiểm tra đầu vào, lỗi, giao dịch và đồng thời theo yêu cầu. Giữ thông tin nhạy cảm trong cấu hình bảo mật và sử dụng dữ liệu thử riêng.
- Chạy unit test, test API và test liên quan trên máy. Đọc kết quả và sửa nguyên nhân trước khi đưa nhánh lên CI. Cập nhật tài liệu khi hành vi thay đổi.

## 6. Kiểm thử và duyệt

- CI chạy lại trên commit của nhánh và PR. Kiểm tra unit, tích hợp API và database, giao diện đầu cuối, phân quyền, dữ liệu biên và hồi quy theo phạm vi của đợt.
- Đối chiếu từng ca với yêu cầu. Ghi nhận PASS, FAIL, SKIP hoặc BLOCKED dựa trên kết quả thật, giữ log và bằng chứng, chạy lại sau khi sửa lỗi.
- Người duyệt kiểm tra diff, đặc tả, rủi ro và kết quả CI. Hợp nhất vào main theo chính sách đã thống nhất. Nếu dự án dùng duyệt tự động bằng CI, ghi rõ các kiểm tra bắt buộc và phạm vi chúng bao phủ.

## 7. Phát hành và vận hành

- Triển khai artifact đã kiểm thử lên staging, kiểm tra các luồng quan trọng và lấy xác nhận nghiệm thu. Chuẩn bị cấu hình, migration, sao lưu và cách khôi phục.
- Triển khai production theo quyền được cấp, kiểm tra health, log và các luồng chính sau phát hành. Theo dõi lỗi, hiệu năng và phản hồi, xử lý sự cố và áp dụng rollback khi cần.
- Bàn giao README, hướng dẫn chạy, tài liệu API, sơ đồ, kết quả test, danh sách hạn chế và hướng dẫn vận hành. Ghi phiên bản đã bàn giao.

## Nguồn tham khảo

- [Microsoft - Development lifecycle](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/considerations/development-strategy-development-lifecycle)
- [Microsoft - Effective testing practices](https://learn.microsoft.com/en-us/azure/well-architected/design-guides/testing)
- [Google Cloud - DevOps capabilities](https://docs.cloud.google.com/architecture/devops)
