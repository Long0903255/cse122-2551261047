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

## 5. Kết quả thực hiện

- Hoàn thiện tiêu đề **Danh lam thắng cảnh** căn giữa chữ đỏ (`.text-center.fg-danger`) và lưới 3 thẻ địa danh trong `.row.g-7` sử dụng cột `.sm:col-6.lg:col-4` (1 cột trên điện thoại, 2 cột từ `>= 576px`, 3 cột từ `>= 1024px`).
- Mỗi thẻ `.card.h-100.shadow-sm` hiển thị ảnh `.card-img-top` cao `175px` (`object-fit: cover`), mô tả `.fg-3` và nút đỏ `.btn-solid.theme-danger.mt-auto.w-100` gắn `data-bs-toggle="dialog"`, `data-bs-target="#md"`, `data-title` và `data-info`.
- Khối câu hỏi thường gặp `.accordion.theme-primary#ac` gồm 2 mục `<details class="accordion-item" name="ac">` (*Kinh nghiệm du lịch* mở sẵn, *Chi phí dự kiến* đóng sẵn) có biểu tượng `svg.accordion-icon` tự đóng mở độc quyền mà không cần JavaScript.
- Hộp thoại `<dialog class="dialog" id="md">` tự động cập nhật tiêu đề `#mdTitle` và nội dung `#mdBody` theo nút *Chi tiết* vừa bấm thông qua sự kiện `show.bs.dialog` và `event.relatedTarget`.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài tập áp dụng hoàn toàn chuẩn Bootstrap 6 (thay `.modal` bằng `<dialog class="dialog">`, thay `.collapse` accordion bằng `<details name="ac">`, dùng `.btn-solid.theme-danger`, `.fg-3`, `.sm:col-6`, `.lg:col-4`).
- Ảnh `5-mekong.jpg` được sưu tầm từ nguồn mở **Wikimedia Commons** (giấy phép Creative Commons); các ảnh `2-son-doong.jpg` và `6-phong-nha.jpg` là ảnh tư liệu danh thắng lưu cục bộ trong `images/`.
