# ex26 – Form đăng ký CLB Lập trình Web với Bootstrap 6

## 1. Giới thiệu

Bài tập xây dựng biểu mẫu **Đăng ký Câu lạc bộ Lập trình Web** bằng **Bootstrap 6 (`6.0.0-alpha.2`)** kết hợp xử lý sự kiện gửi và nhập lại biểu mẫu bằng **JavaScript**.

Trọng tâm thực hành là áp dụng hệ thống lớp biểu mẫu mới của Bootstrap 6: thẻ `.card.club-card` có tiêu đề nền xanh lá, lưới biểu mẫu `form.row.g-5` + `.md:col-6`, cấu trúc trường `.form-field`, danh sách chọn `<select class="form-control">`, nút chọn `.radio` / `.check` không cần lớp bọc `form-check`, thuộc tính `data-bs-validate`, nút `.btn-solid.theme-*` và hộp thông báo `.alert.theme-success`.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc ngữ nghĩa `<main>`, `<section>`, `<form data-bs-validate>`, đầy đủ `<label for="...">`, `inputmode="numeric"`, `autocomplete`, `role="radiogroup"`, `role="alert"` và `aria-live="polite"`.
- **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua jsDelivr CDN (`bootstrap.min.css` và `bootstrap.bundle.min.js` dạng `type="module"`).
- **CSS3 tùy chỉnh (`css/style.css`)**: Biến `:root` quản lý độ rộng tối đa `.club-card` (`720px`), bo góc, vòng sáng focus; responsive `@media (max-width: 575.98px)` và `@media (prefers-reduced-motion: reduce)`.
- **JavaScript ES6 (`js/script.js`)**: Chặn tải lại trang (`preventDefault()`), kiểm tra hợp lệ (`checkValidity()`, chặn chuỗi chỉ có khoảng trắng), hiển thị thông báo đăng ký thành công trong `#ketQua` bằng `textContent` và ẩn lại thông báo khi bấm **Nhập lại** (`reset`).

## 3. Cấu trúc thư mục

```text
ex26/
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

1. Mở thư mục `ex26` bằng **Visual Studio Code** (cần kết nối Internet để nạp Bootstrap 6 từ CDN).
2. Mở `ex26/index.html` bằng **Live Server** hoặc trực tiếp trên trình duyệt web.
3. Điền đầy đủ Họ và tên, Mã sinh viên, Email, chọn Lớp, Kỹ năng yêu thích và bấm **Đăng ký ngay** để xem hộp thông báo xanh lá; bấm **Nhập lại** để xóa biểu mẫu và ẩn thông báo.
