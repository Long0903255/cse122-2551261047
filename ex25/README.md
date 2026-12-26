# ex25 – Trang du lịch với Navbar & Grid

## 1. Giới thiệu

Bài tập xây dựng trang chủ giới thiệu các điểm đến du lịch Việt Nam của **CSE.TLU Travel** bằng thư viện **Bootstrap 6 (`6.0.0-alpha.2`)**.

Trọng tâm thực hành là làm quen với các cú pháp mới của Bootstrap 6: thanh điều hướng `.navbar` co giãn bằng thành phần `<dialog class="drawer drawer-end">` (`lg:navbar-expand`, `data-bs-theme="dark"`), khối tiêu đề Hero dùng tiện ích thang khoảng cách mới `0–12` (`p-7`, `mb-7`, `fs-3xl`), lưới 12 cột với tiền tố breakpoint (`row g-7` + `md:col-4`) và các thẻ `.card.h-100.shadow-sm` đồng chiều cao.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc ngữ nghĩa `<header>`, `<nav>`, `<dialog>`, `<main>`, `<section>`, `<article>`, `<footer>`, thiết lập `lang="vi"` và `data-bs-theme="light"`.
- **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua jsDelivr CDN:
  - CSS: `bootstrap.min.css` (Navbar Drawer, Grid `md:col-4`, Card, tiện ích `bg-1`, `fg-3`, `fs-3xl`, `btn-outline theme-primary`).
  - JavaScript ES Module: `<script type="module" src="...bootstrap.bundle.min.js">` điều khiển mở/đóng Drawer menu trên màn hình `< 1024px`.
- **CSS3 tùy chỉnh (`css/style.css`)**:
  - Biến `:root` quản lý chiều cao ảnh thẻ (`180px`), đổ bóng hover, thời gian chuyển động và viền focus.
  - Quy tắc `.card-img-top { height: var(--card-img-height); object-fit: cover; }` giúp 3 ảnh địa danh luôn bằng nhau.
  - Responsive `@media (max-width: 1023.98px)`, `@media (max-width: 767.98px)` và `@media (prefers-reduced-motion: reduce)`.

## 3. Cấu trúc thư mục

```text
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex25` bằng **Visual Studio Code** (cần kết nối Internet để tải Bootstrap 6 qua CDN).
2. Nhấp chuột phải vào `index.html` và chọn **Open with Live Server**, hoặc mở trực tiếp tệp `ex25/index.html` bằng trình duyệt web.
3. Thu hẹp cửa sổ trình duyệt xuống `< 1024px` để thấy nút menu hamburger bật Drawer từ bên phải, và `< 768px` để kiểm tra 3 thẻ địa danh xếp thành 1 cột.

## 5. Kết quả thực hiện

- Xây dựng thanh điều hướng `.navbar.lg:navbar-expand.bg-primary` với `data-bs-theme="dark"`, thương hiệu **CSE.TLU Travel** bên trái, cụm menu `Trang chủ`, `Điểm đến`, `Liên hệ` căn phải bằng `ms-auto` trên màn hình `>= 1024px` và tự động chuyển thành `<dialog class="drawer drawer-end" id="menu">` mở bằng nút hamburger trên màn hình nhỏ hơn.
- Tạo khối Hero Banner `.p-7.mb-7.bg-white.rounded-5.shadow-sm` với tiêu đề `.fs-3xl.fw-bold` (*Khám phá Việt Nam*) và mô tả `.fg-3.mb-0`.
- Bố trí 3 thẻ địa danh (**Vịnh Hạ Long**, **Thác Bản Giốc**, **Đỉnh Fansipan**) trong `.row.g-7` với `.md:col-4` (3 cột từ `>= 768px`, 1 cột dưới `768px`), chiều cao thẻ bằng nhau (`.card.h-100.shadow-sm`), ảnh `.card-img-top` cao đồng nhất `180px` (`object-fit: cover`) và nút viền xanh `.btn-outline.theme-primary.btn-sm`.
- Chân trang `.bg-black.fg-white.text-center.py-5.mt-7` hiển thị `© 2026 CSE.TLU - Bootstrap 6`.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Tệp JavaScript của Bootstrap 6 được nạp dạng `<script type="module">` để thành phần Drawer hoạt động đúng chuẩn.
- Ba ảnh địa danh (`1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg`, `4-fansipan.jpg`) được sưu tầm từ nguồn mở **Wikimedia Commons** (giấy phép Creative Commons) và lưu cục bộ trong `images/`.
