# ex22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## 1. Giới thiệu

Bài tập minh họa kỹ thuật **Dark / Light Theme hiện đại** sử dụng hệ thống 5 biến màu CSS (CSS Custom Properties) trong `:root` cho chế độ Sáng và ghi đè trong `body.toi` cho chế độ Tối. Người dùng có thể bấm nút gạt hình viên thuốc để chuyển đổi mượt mà giữa hai giao diện, đồng thời trạng thái lựa chọn được tự động ghi nhớ bằng `localStorage`.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc semantic với `<main>`, `<header class="thanh-dau">`, nút gạt `<button class="cong-gat" role="switch" aria-checked="true">`, 3 thẻ `<article class="the">` và vùng trạng thái `<p id="trang-thai" aria-live="polite">`.
- **CSS3**:
  - 5 biến màu ngữ nghĩa (`--nen`, `--chu`, `--the`, `--vien`, `--nhan`) khai báo tại `:root` (Sáng) và ghi đè tại `body.toi` (Tối).
  - Nút gạt kích thước `64px × 32px` bo tròn `999px` với chấm tròn `::after` trượt mượt bằng `transform: translateX(32px)`.
  - Hiệu ứng chuyển màu mượt `transition` trên nền, chữ, viền, nút gạt và thẻ nội dung, kèm Media Query cho di động (`@media (max-width: 540px)`) và `@media (prefers-reduced-motion: reduce)`.
- **JavaScript (ES6)**:
  - Thêm/gỡ class `.toi` trên `<body>`, đồng bộ `aria-checked`, `title` và nội dung dòng trạng thái cuối trang.
  - Lưu và khôi phục chế độ đã chọn an toàn bằng `localStorage` (có `try/catch` phòng trình duyệt chặn lưu trữ).

## 3. Cấu trúc thư mục

```text
ex22/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex22` bằng **Visual Studio Code**.
2. Chạy trang bằng **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex22/index.html` trên trình duyệt web.
3. Nhấn nút gạt ở góc phải phía trên để chuyển đổi giữa chế độ **TỐI** và **SÁNG** và tải lại trang để kiểm tra tính năng ghi nhớ chế độ.

## 5. Kết quả thực hiện

- **Bảng biến màu (`:root` và `body.toi`)**: Đầy đủ 5 biến ngữ nghĩa `--nen`, `--chu`, `--the`, `--vien`, `--nhan`; toàn bộ thành phần giao diện tham chiếu qua `var(...)`.
- **Thanh đầu trang (`.thanh-dau`)**: Tiêu đề *"Chế độ Tối / Sáng"* bên trái, nút gạt `.cong-gat` (`64px × 32px`, bo tròn `999px`) bên phải với chấm tròn trượt mượt.
- **3 thẻ thông tin (`.the`) & dòng trạng thái**: Giải thích rõ cơ chế Biến CSS, Chuyển đổi bằng JavaScript, Chuyển màu mượt và hiển thị trạng thái hiện hành (*TỐI* / *SÁNG*) ở cuối trang.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Đề bài không sử dụng ảnh ngoài; thư mục `images/` chỉ chứa ảnh chụp giao diện thực tế `avatar.jpg`.
- Hỗ trợ đầy đủ trợ năng (`role="switch"`, `aria-checked`, `aria-live="polite"`, `prefers-reduced-motion`) và ghi nhớ chế độ bằng `localStorage`.
