---
name: test
description: Tạo hoặc cập nhật CI/CD, Test Case Markdown, Unit Test và kiểm thử tích hợp từ báo cáo nghiệp vụ, mã nguồn hoặc repo GitHub. Dùng khi người dùng yêu cầu kiểm thử, sửa test lỗi, thiết lập pipeline hoặc phát triển tính năng kèm test.
---

# Kiểm thử và CI/CD

## Chọn công cụ hỗ trợ

Chọn skill theo đúng phần việc được giao. Đọc SKILL.md tương ứng trước khi dùng. Kiểm tra phụ thuộc, kết nối và quyền thực tế. Chỉ gửi dữ liệu ra dịch vụ ngoài hoặc thay đổi tài nguyên từ xa trong phạm vi người dùng cho phép. Nếu công cụ thiếu, nêu giới hạn và tiếp tục các phần có thể làm được.

- `$playwright`, `$playwright-interactive`, `$screenshot`. Dùng Playwright để kiểm tra trình duyệt, bản interactive khi cần lặp thao tác trong phiên tương tác. Chụp màn hình hệ điều hành khi được yêu cầu. Đưa các ca cần chạy lại vào test runner của dự án.
- `$gh-fix-ci`, `$gh-address-comments`, `$yeet`. Chọn công cụ theo việc sửa GitHub Actions hoặc xử lý nhận xét PR. Chỉ dùng yeet khi có yêu cầu rõ ràng stage, commit, push và mở PR.
- `$figma`, `$figma-use`, `$figma-implement-design`. Đối chiếu màn hình với thiết kế được phép truy cập. Dùng kỹ năng triển khai khi cần sửa giao diện theo mẫu. Đọc figma-use trước mỗi lần dùng use_figma.
- `$aspnet-core`, `$winui-app`, `$chatgpt-apps`, `$cli-creator`, `$jupyter-notebook`. Khi cần sửa code kèm test, chọn kỹ năng theo nền tảng của phần bị lỗi.

## Khảo sát trước khi sửa

Đọc yêu cầu hiện tại, báo cáo được chỉ định, kết quả $doc-bc hoặc ghi chú đúng dự án. Trong repo, kiểm tra hướng dẫn, nhánh và remote, manifest, lockfile, lệnh chạy, workflow, test, báo cáo cũ và TEST-TODO.md. Ưu tiên xử lý các ca đang chờ đã có đủ dữ liệu. Nếu chỉ có báo cáo, xác định thư mục dự án đích. Áp dụng quy tắc nghiên cứu GitHub của người dùng trước khi triển khai tính năng phức tạp hoặc chưa quen.

Lập ánh xạ yêu cầu → mã TC → test tự động → job CI → kết quả gần nhất. So sánh các nhánh hành vi, quyền, điều kiện biên, lỗi và thao tác lặp với test hiện có. Giữ mã ca cũ, tránh sinh lại file và workflow trùng mục đích. Chọn tên và vị trí theo repo, dùng quy ước dưới đây khi dự án chưa có.

## Kiểm thử sau khi đối chiếu báo cáo và code

- Với từng sai lệch được giao sửa, liên kết yêu cầu hoặc UC với ca kiểm thử và viết test thể hiện hành vi mong đợi trước khi sửa nếu khả thi. Ghi rõ khi không thể chạy test thất bại trước, hoặc khi thiếu code hay môi trường.
- Chọn ca liên vai trò, trạng thái và điều kiện chuyển trạng thái phù hợp nghiệp vụ, kể cả trường hợp chưa đủ điều kiện, đã hủy hoặc thao tác đồng thời. Ví dụ lịch khám: check-in → bác sĩ lưu kết quả → hoàn tất → bệnh nhân và admin xem kết quả; kiểm tra quyền xem trước khi hoàn tất theo yêu cầu dự án.
- Phân biệt kết quả unit/API cục bộ, SQL tích hợp, trình duyệt và CI trên GitHub; nêu số ca đạt, lỗi, bỏ qua hoặc bị chặn theo từng loại nếu có. Ca bỏ qua không được tính là đạt; không suy ra CI đã chạy hoặc đạt từ kết quả cục bộ.

## Tạo và cập nhật bộ kiểm thử

- Ghi phạm vi, điều kiện chạy và lệnh tái hiện vào TEST-PLAN.md. Lưu Test Case dạng Markdown trong tests/test-cases/. Mỗi ca có mã ổn định, yêu cầu nguồn, vai trò, tiền điều kiện, dữ liệu, bước thực hiện, kết quả mong đợi, kết quả thực tế, trạng thái và đường dẫn test liên quan. Bỏ qua xuất Excel.
- Khi mới có báo cáo, tạo CI chạy được ngay để kiểm tra tính đầy đủ, mã TC duy nhất và liên kết giữa yêu cầu, ca thử, danh sách chờ. Kiểm tra bằng một mẫu đúng và một mẫu lỗi trong vùng thử riêng. Ghi rõ đây là kiểm tra tài liệu. Với code chưa có, tạo ca nghiệp vụ và hợp đồng đầu vào/đầu ra theo đặc tả. Nếu đã biết stack, chuẩn bị job chạy test theo lệnh dự án khi có mã nguồn. Nếu chưa biết stack, thiết lập kiểm tra phát hiện mã nguồn mới và báo lỗi có hướng xử lý khi chưa có runner tương ứng. Cần chạy kiểm tra phát hiện trên mỗi push kể cả khi chưa có test.
- Khi có code, ưu tiên framework và pipeline hiện có. Bổ sung unit test cùng lúc viết hoặc sửa chức năng. Kiểm thử tích hợp cho ranh giới dịch vụ hoặc dữ liệu và E2E cho luồng quan trọng khi có môi trường phù hợp. Dùng dữ liệu kiểm thử độc lập. Đo coverage theo công cụ của repo, ghi nhận cả nhánh nghiệp vụ còn thiếu.
- Ghi ca bị chặn vào TEST-TODO.md gồm mã TC, lý do, điều kiện mở khóa, vị trí dự kiến, bước tiếp theo và lần kiểm tra cuối. Phân biệt chờ code, chờ môi trường, bỏ qua, thất bại và đạt. Chỉ đánh dấu đã tự động hóa khi ca thực sự được runner thu thập. Ở lượt sau, kiểm tra lại các điều kiện và cập nhật từng mục.

## Chạy, lưu và sửa

1. Dùng CI sẵn có hoặc tạo workflow GitHub Actions trong .github/workflows/ cho push và pull_request, kiểm tra bộ lọc nhánh và đường dẫn. Cài phụ thuộc theo lockfile, dùng đúng phiên bản runtime. Khi đã có code và yêu cầu test tự động, job phải phát hiện thiếu runner, thu thập 0 test hoặc chỉ chạy ca giả. Duy trì mã thoát thất bại của bước chạy test.
2. Mỗi lần chạy, lưu báo cáo gốc, log đã lọc bí mật và coverage nếu có trong reports/test-results/ theo mã lần chạy và lần thử. Cập nhật TEST-RESULTS.md hoặc lịch sử tương đương với thời gian, commit, môi trường, lệnh, số ca theo trạng thái, lỗi và liên kết tới kết quả. CI ghi bản tổng hợp vào job summary và tệp lịch sử trong artifact. Dùng bước lưu với điều kiện always() khi phù hợp kể cả khi test lỗi. Dùng actions/upload-artifact hoặc cơ chế tương đương, đặt tên riêng theo job, ma trận, run ID và attempt. Ghi thời hạn lưu theo repo, không tạo vòng lặp commit từ CI. Nếu không có tệp kết quả, ghi rõ bước lỗi và nguyên nhân.
3. Khi test lỗi, tái hiện và phân biệt lỗi code, test, cấu hình hoặc môi trường. Tự sửa lỗi trong phạm vi được phép rồi chạy lại ca lỗi và các test liên quan. Giữ bằng chứng trước và sau. Chỉ thay kỳ vọng khi có căn cứ nghiệp vụ. Không vô hiệu hóa test, hạ ngưỡng hay che mã lỗi để đạt CI. Khi vướng quyền, thiếu dữ liệu hoặc không còn tiến triển sau khi thử cách khắc phục hợp lý, ghi rõ phần còn chặn và tiếp tục việc độc lập.
4. CD phụ thuộc môi trường triển khai, cấu hình đích và quyền đã xác nhận. Chỉ cho triển khai sau khi các kiểm tra bắt buộc đạt. Nếu chưa có đích, kiểm tra build hoặc đóng gói khi khả thi, ghi điều kiện còn thiếu cho CD. Quyền push bộ test tách biệt với quyền phát hành thực tế. Kiểm tra tác động của workflow sẵn có trước khi push.

## GitHub và bàn giao

Khi repo đích, nhánh và quyền ghi đã rõ, tự commit và push các thay đổi thuộc nhiệm vụ theo quy trình repo. Kiểm tra diff, loại bỏ bí mật và thay đổi ngoài phạm vi. Không force push. Nếu thiếu remote, giữ kết quả cục bộ và hỏi URL đích. Khi đã push, xác minh SHA trên remote, theo dõi đúng run nếu có quyền truy cập, sửa lỗi trong phạm vi và kiểm tra lại. Trả liên kết commit, run và artifact đã xác minh, phân biệt kết quả local với CI.

Bàn giao danh sách thay đổi, lệnh chạy lại, số ca đạt, lỗi, bỏ qua và đang chờ, nơi lưu kết quả, trạng thái CI và CD. Xem [ví dụ nghiệm thu](README.md) để phân biệt ca chờ code và test đã chạy.
