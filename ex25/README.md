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
