# ex28 – Trình chiếu ảnh Carousel & Tabs

## 1. Giới thiệu

Bài tập thiết kế trang giới thiệu hành trình du lịch **Khám phá điểm đến** kết hợp hai thành phần tương tác của **Bootstrap 6 (`6.0.0-alpha.2`)**: bộ trình chiếu ảnh **Carousel** (dựng trên CSS `scroll-snap` kèm hàng điều khiển phủ `.carousel-overlay-controls`) và cụm chuyển đổi thông tin **Nav Pills / Tab Content**.

Người dùng có thể xem 3 danh thắng (*Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc*) qua nút điều hướng Trước/Tiếp hoặc các chấm chỉ mục, và chuyển đổi nhanh giữa 3 tab **Giới thiệu**, **Lịch trình**, **Chi phí**.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc ngữ nghĩa `<main>`, `<section>`, đầy đủ `aria-roledescription="carousel"`, `role="tablist"`, `role="tab"`, `role="tabpanel"` và thuộc tính `data-bs-*` chuẩn Bootstrap 6.
- **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua jsDelivr CDN (`bootstrap.min.css` và `bootstrap.bundle.min.js` dạng `type="module"`):
  - Carousel: `.carousel.carousel-overlay.slide`, `data-bs-autoplay="true"`, `.carousel-overlay-controls`, `.carousel-icon-prev` / `.carousel-icon-next`, tự dựng hộp chú thích bằng lớp tiện ích `.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white`.
  - Tabs: `ul.nav.nav-pills` căn giữa bằng `div.d-flex.justify-content-center.mt-9`, `data-bs-toggle="tab"` và `.tab-content` / `.tab-pane` (tự mờ dần khi hiện, không cần `.fade`).
- **CSS3 tùy chỉnh (`css/style.css`)**: Biến `:root`, giới hạn `.container { max-width: 900px; }`, cố định ảnh slide cao `360px` (`object-fit: cover`), responsive `@media` cho tablet/mobile và `@media (prefers-reduced-motion: reduce)`.

## 3. Cấu trúc thư mục

```text
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex28` bằng **Visual Studio Code** (cần kết nối Internet để tải Bootstrap 6 CDN).
2. Mở `ex28/index.html` bằng **Live Server** hoặc trực tiếp trên trình duyệt web.
3. Thử bấm nút `<` / `>`, các chấm chỉ mục trên trình chiếu ảnh và chuyển đổi qua lại giữa 3 tab **Giới thiệu**, **Lịch trình**, **Chi phí**.

## 5. Kết quả thực hiện

- Hoàn thiện bộ trình chiếu ảnh `#trinh` (`.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow`) nằm trong `.container` rộng tối đa `900px`, chiều cao ảnh đồng nhất `360px` (`object-fit: cover`).
- Tái tạo hộp chú thích tối mờ 50% (`.bg-black.bg-opacity-50.fg-white.rounded.px-7.py-3`) căn giữa phía trên thanh chấm chỉ mục cho 3 slide (*Vịnh Hạ Long*, *Hang Sơn Đoòng*, *Thác Bản Giốc*) cùng hàng điều khiển `.carousel-overlay-controls` (nút Trước/Tiếp và 3 chấm chỉ mục).
- Xây dựng thanh chuyển đổi 3 tab `.nav.nav-pills` căn giữa dưới Carousel (*Giới thiệu*, *Lịch trình*, *Chi phí*) gắn `data-bs-toggle="tab"` liên kết tới 3 khung `.tab-pane` (`#t1`, `#t2`, `#t3`) trong `.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm`.
- Responsive tự co chiều cao ảnh xuống `280px` trên tablet và `230px` trên điện thoại để bố cục cân đối, không che nút điều khiển.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài tập áp dụng hoàn toàn chuẩn Bootstrap 6 mới (`data-bs-autoplay="true"`, `.carousel-overlay-controls`, `.carousel-icon-prev` / `.carousel-icon-next`, không dùng `.carousel-caption` và `.fade`).
- Các ảnh `1-vinh-ha-long.jpg` và `3-thac-ban-gioc.jpg` được sưu tầm từ nguồn mở **Wikimedia Commons** (giấy phép Creative Commons); ảnh `2-son-doong.jpg` là ảnh tư liệu danh thắng Việt Nam lưu cục bộ trong `images/`.
