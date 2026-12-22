# Đọc hiểu báo cáo với $doc-bc

Ví dụ kết hợp công cụ trong chat

```text
$doc-bc Đối chiếu luồng trong PDF đính kèm với màn hình từ liên kết Figma tôi cung cấp.
```

[Xem các skill hỗ trợ và điều kiện sử dụng](SKILL.md#chọn-công-cụ-hỗ-trợ). Trên máy khác, dùng `$skill-installer` để cài skill còn thiếu từ [OpenAI Skills](https://github.com/openai/skills/tree/main/skills/.curated). Các dịch vụ ngoài cần kết nối riêng.

Đính kèm một báo cáo phân tích nghiệp vụ của dự án, có thể là DOCX hoặc PDF. Trong chat Codex của dự án, gõ lệnh sau.

```text
$doc-bc Đọc và ghi nhớ báo cáo đính kèm. Tóm tắt nghiệp vụ, liệt kê chức năng cùng flow và chỉ ra phần còn thiếu theo mẫu Media-book.
```

## Kết quả mong đợi

- Tóm tắt nghiệp vụ theo tác nhân và quy tắc.
- Danh sách chức năng với luồng chính, nhánh lỗi và kết quả.
- Bảng đối chiếu Use Case, Activity, Sequence cho từng chức năng, vị trí sơ đồ và đề xuất bổ sung.

Khi yêu cầu ghi nhớ, Codex lưu bản phân tích trong thư mục dự án tại `docs/phan-tich/bao-cao.md` nếu có quyền ghi. Khi mở lại dự án, bạn có thể hỏi tiếp bằng `$doc-bc Dựa trên ghi chú đã lưu, chức năng nào còn thiếu Sequence?`

## Ví dụ nghiệm thu

Nếu báo cáo có đặc tả đặt lịch, hình Use Case và hình Activity nhưng thiếu hẳn phần Sequence, kết quả phải nêu luồng đặt lịch đã đọc được, chỉ ra phần Sequence còn thiếu và đề xuất các tương tác cần bổ sung. Nếu có hình nhưng chữ quá mờ để kiểm tra, kết quả phải ghi “chưa xác minh”.

[Quy trình của skill](SKILL.md) và [chuẩn đối chiếu Media-book](references/media-book.md) đi kèm trong thư mục này.

## Ví dụ đối chiếu với code

```text
$doc-bc Đối chiếu các UC trong báo cáo đính kèm với code và test của repo hiện tại; bỏ qua UI/UX, chỉ rõ mục thiếu hoặc sai lệch và dẫn bằng chứng.
```

Kết quả nêu phiên bản báo cáo và code được kiểm tra; mỗi UC trong phạm vi có trạng thái và vị trí bằng chứng. Sơ đồ chưa đọc được ghi là chưa xác minh.
