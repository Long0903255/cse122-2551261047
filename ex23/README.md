# ex23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## 1. Giới thiệu

Bài tập xây dựng trang **Thư viện ảnh — Hiệu ứng Hover** trưng bày 6 danh thắng thiên nhiên nổi tiếng của Việt Nam (*Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long, Động Phong Nha*).

Mục đích của bài thực hành là kết hợp **CSS Grid**, **CSS Transform**, **CSS Transition**, kỹ thuật cắt khung `overflow: hidden` và lớp phủ chú thích `linear-gradient` đặt bằng `position: absolute` để tạo hiệu ứng phóng to ảnh mượt mà ngay trong khung bo tròn mà không cần dùng đến JavaScript.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc ngữ nghĩa với `<main>`, `<header>`, `<section>`, `<figure>`, `<figcaption>`, thuộc tính `tabindex="0"`, `alt` mô tả chi tiết và `decoding="sync"` cho 6 ảnh hiển thị ngay trên màn hình đầu tiên.
- **CSS3**:
  - Biến CSS trong `:root` quản lý màu nền, màu chữ, màu viền focus, bóng đổ thẻ và màu lớp phủ gradient.
  - Bố cục lưới **CSS Grid** (`repeat(3, 1fr)`, khoảng cách `16px`, chiều rộng tối đa `1000px`).
  - Kỹ thuật **Hover Zoom trong khung**: `overflow: hidden` trên `.o-anh`, `object-fit: cover` cùng `transform: scale(1.02)` mặc định và phóng to `scale(1.12)` mượt mà trong `0.4s ease` khi rê chuột (`:hover`) hoặc focus bàn phím (`:focus`, `:focus-visible`).
  - Lớp phủ chú thích `.lop-phu` dùng `position: absolute; inset: auto 0 0 0` với nền `linear-gradient(transparent, var(--overlay-dark))`.
  - **Responsive Design** với `@media (max-width: 820px)` (2 cột), `@media (max-width: 540px)` (1 cột) và `@media (prefers-reduced-motion: reduce)`.

## 3. Cấu trúc thư mục

```text
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex23` bằng **Visual Studio Code**.
2. Nhấp chuột phải vào file `index.html` và chọn **Open with Live Server** (nếu đã cài tiện ích Live Server), hoặc mở trực tiếp file `ex23/index.html` bằng trình duyệt web (Chrome, Edge, Firefox).
3. Rê chuột lên từng khung ảnh (hoặc nhấn phím `Tab` để di chuyển bàn phím) để quan sát hiệu ứng phóng to mượt mà trong khung bo tròn và lớp phủ chú thích.
