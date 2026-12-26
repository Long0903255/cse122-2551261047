# ex30 – Bảng điều khiển quản trị Admin Dashboard

## 1. Giới thiệu

Bài tập tổng hợp khép lại chuỗi 30 bài thực hành thiết kế giao diện Web, xây dựng trang **Bảng điều khiển quản trị — CSE.TLU Admin** toàn màn hình bằng **Bootstrap 6 (`6.0.0-alpha.2`)**.

Giao diện kết hợp đầy đủ các thành phần cốt lõi của một trang quản trị hiện đại: thanh điều hướng bên trái tối màu cố định `230px` (**Sidebar**), thanh tiêu đề đầu trang kèm nút hành động, hàng 4 thẻ chỉ số thống kê (**KPI Stat Cards**) có thanh tiến độ (**Progress**) cao `6px` và khối **Tiến độ theo chương** dạng danh sách phẳng (**List Group**) kèm huy hiệu màu ngữ nghĩa (**Badges**).

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc ngữ nghĩa `<aside>`, `<nav>`, `<main>`, `<header>`, `<section>`, `<article>`, thuộc tính `aria-current="page"`, `role="progressbar"`, `aria-valuenow` và `aria-valuetext`.
- **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua jsDelivr CDN (`bootstrap.min.css` và `bootstrap.bundle.min.js` dạng `type="module"`):
  - Khung toàn màn hình: `.container-fluid.px-0 > .row.g-0.min-vh-100`.
  - Sidebar tối màu: `.bg-inverse.fg-white.p-5`, menu dọc `ul.nav.flex-column.gap-1.mt-5`, `.nav-link.w-100.justify-content-start`, mục hoạt động `.active.bg-primary.fg-white.rounded` và mục phụ `.fg-white.fg-opacity-50`.
  - Lưới KPI & Progress: `.row.g-5` + 4 cột `.md:col-3`, thanh tiến độ `.progress` / `.progress-bar.theme-*`.
  - Danh sách phẳng: `.card.shadow-sm.border-0` + `ul.list-group.list-group-flush` và huy hiệu `.badge.theme-*`.
- **CSS3 tùy chỉnh (`css/style.css`)**: Biến `:root`, đặt `.sidebar { width: 230px; }` và `.progress { --bs-progress-height: 6px; }` (tự ghi đè lớp `@layer` của Bootstrap 6 không cần `!important`), responsive `@media (max-width: 767.98px)`, `@media (max-width: 575.98px)` và `@media (prefers-reduced-motion: reduce)`.

## 3. Cấu trúc thư mục

```text
ex30/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex30` bằng **Visual Studio Code** (cần kết nối Internet để nạp Bootstrap 6 qua CDN).
2. Mở `ex30/index.html` bằng **Live Server** hoặc trực tiếp trên trình duyệt web.
3. Quan sát giao diện toàn màn hình trên máy tính (`Sidebar 230px` + 4 thẻ KPI cùng hàng) và thu hẹp cửa sổ xuống `< 768px` để kiểm tra Sidebar tự chuyển thành thanh điều hướng trên cùng và 4 thẻ KPI xếp gọn thành 1 cột.
