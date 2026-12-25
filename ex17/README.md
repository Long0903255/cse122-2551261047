# ex17 – Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## 1. Giới thiệu

Bài tập xây dựng biểu mẫu **Đăng ký tài khoản** tích hợp kiểm tra dữ liệu phía trình duyệt (Client-side Form Validation) bằng JavaScript. Biểu mẫu gồm 4 trường (**Họ và tên**, **Email**, **Mật khẩu**, **Xác nhận mật khẩu**), cung cấp phản hồi trực quan theo thời gian thực khi người dùng gõ sửa (`input`) cũng như khi nhấn nút **Đăng ký** (`submit`).

## 2. Công nghệ sử dụng

- **HTML5**: Biểu mẫu `<form class="the-dk" novalidate>` với 4 cặp `<label>` – `<input>` (có `inputmode="email"`, `autocomplete`, `aria-describedby`) và vùng thông báo phản hồi `<div class="tb" aria-live="polite">`.
- **CSS3**:
  - Biến màu trong `:root` cho nền trang kem cam `#fff7ed`, viền thẻ `#fed7aa`, nút cam `#c2410c`, trạng thái lỗi (`#dc2626` / `#fef2f2`) và trạng thái hợp lệ (`#16a34a`).
  - Trạng thái tập trung (`:focus`) tương ứng theo từng màu trạng thái và Media Query (`@media (max-width: 520px)`) cho thiết bị di động.
- **JavaScript (ES6)**:
  - Kiểm tra **Họ và tên** (không rỗng, tối thiểu 2 ký tự), **Email** (biểu thức chính quy `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` kèm lý do lỗi cụ thể như thiếu `@` hoặc thiếu tên miền), **Mật khẩu** (ít nhất 6 ký tự) và **Xác nhận mật khẩu** (không rỗng và khớp chính xác với mật khẩu, tự kiểm tra lại ngay khi mật khẩu thay đổi).
  - Gắn/gỡ class `input.loi` / `input.ok`, `.tb.loi` / `.tb.ok`, cập nhật `aria-invalid` và tự động đưa con trỏ về ô lỗi đầu tiên khi bấm gửi.

## 3. Cấu trúc thư mục

```text
ex17/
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

1. Mở thư mục `ex17` bằng **Visual Studio Code**.
2. Chạy bằng **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex17/index.html` trên trình duyệt web.
3. Thử nhập lần lượt dữ liệu sai (tên 1 ký tự, email thiếu tên miền, mật khẩu dưới 6 ký tự, xác nhận không khớp) và dữ liệu hợp lệ để quan sát viền đỏ/xanh lá cùng dòng thông báo trực tiếp dưới từng ô.

## 5. Kết quả thực hiện

- **Khung biểu mẫu (`.the-dk`)**: Rộng tối đa `560px`, nền `#ffffff`, viền `#fed7aa`, bo góc `12px`, đặt trên nền trang `#fff7ed`.
- **Phản hồi trạng thái lỗi (`input.loi`, `.tb.loi`)**: Viền `2px solid #dc2626`, nền `#fef2f2`, thông báo chữ đỏ `✗ [Lý do lỗi cụ thể]`.
- **Phản hồi trạng thái hợp lệ (`input.ok`, `.tb.ok`)**: Viền `2px solid #16a34a`, nền `#ffffff`, thông báo chữ xanh lá `✓ Hợp lệ`.
- **Nút Đăng ký (`.nut-gui`)**: Nền `#c2410c`, chữ trắng `#ffffff`, rộng `100%`, bo góc `8px`.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài thực hành tập trung vào kiểm tra biểu mẫu bằng JavaScript thuần, biểu thức chính quy email và phản hồi UX/accessibility trực quan ngay trong lúc nhập.
- Đề bài không sử dụng ảnh ngoài; thư mục `images/` chỉ chứa ảnh chụp giao diện thực tế `avatar.jpg`.
