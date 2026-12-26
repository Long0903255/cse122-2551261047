# ex27 – Trang sản phẩm du lịch với Card, Modal & Accordion

## 1. Giới thiệu

Bài tập thiết kế trang **Danh lam thắng cảnh** kết hợp 3 thành phần tương tác quan trọng của **Bootstrap 6 (`6.0.0-alpha.2`)**: lưới thẻ **Card** đáp ứng (1 / 2 / 3 cột), hộp thoại **Dialog** dựng trên thẻ `<dialog>` gốc của HTML5 và khối câu hỏi thường gặp **Accordion** dựng trên thẻ `<details name="ac">`.

Người dùng có thể bấm nút **Chi tiết** trên từng địa danh (*Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động Phong Nha*) để mở hộp thoại hiển thị lịch trình và giá vé tương ứng, đồng thời đóng mở các mục hỏi đáp tự động mà không cần JavaScript cho Accordion.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc ngữ nghĩa `<main>`, `<section>`, `<article>`, thẻ `<details name="ac">` / `<summary>` kèm `svg.accordion-icon`, thẻ `<dialog class="dialog" id="md">` và thuộc tính `data-title` / `data-info`.
- **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua jsDelivr CDN (`bootstrap.min.css` và `bootstrap.bundle.min.js` dạng `type="module"`).
- **JavaScript ES Module (nhúng trong `index.html`)**: Lắng nghe sự kiện `show.bs.dialog` trên `#md`, đọc `data-title` và `data-info` từ `event.relatedTarget` để cập nhật động `#mdTitle` và `#mdBody`.
- **CSS3 tùy chỉnh (`css/style.css`)**: Biến `:root`, cố định `.card-img-top` cao `175px` (`object-fit: cover`), hiệu ứng nổi nhẹ khi hover thẻ, độ rộng đáp ứng cho `.dialog`, các `@media` cho tablet/mobile và `prefers-reduced-motion`.

## 3. Cấu trúc thư mục

```text
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex27` bằng **Visual Studio Code** (cần kết nối Internet để tải Bootstrap 6 CDN).
2. Mở `ex27/index.html` bằng **Live Server** hoặc trực tiếp trên trình duyệt web.
3. Bấm nút **Chi tiết** trên từng thẻ địa danh để mở hộp thoại `<dialog>` (có thể đóng bằng nút **Đóng**, dấu `×` hoặc phím `Esc`), và bấm vào 2 mục Accordion bên dưới để kiểm tra cơ chế tự đóng mục còn lại.
