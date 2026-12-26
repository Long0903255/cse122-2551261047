# ex24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## 1. Giới thiệu

Bài tập xây dựng trang **Bảng giá khoá học** gồm 3 gói dịch vụ: **Starter (CƠ BẢN)**, **Pro (PHỔ BIẾN NHẤT)** và **Team (NÂNG CAO)**.

Trọng tâm thực hành là sử dụng **HTML5 và CSS3 thuần** (không nạp Bootstrap) để tổ chức lưới 3 cột bằng nhau, căn thẳng hàng các nút kêu gọi hành động ở đáy thẻ bằng Flexbox dọc, làm nổi bật gói phổ biến ở giữa bằng viền màu chàm `#4f46e5`, nhấc cao thẻ bằng `transform: translateY(-10px)` và đổ bóng chàm mềm mại.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc ngữ nghĩa với `<main>`, `<header>`, `<section>`, `<article class="plan">`, `<span class="tag">`, `<div class="price">`, danh sách quyền lợi `<ul>` và các nút `<button type="button">` kèm `aria-label`.
- **CSS3 thuần**:
  - Biến CSS trong `:root` quản lý toàn bộ bảng màu nền, viền, màu nhấn chàm `#4f46e5`, màu chữ và đổ bóng.
  - **CSS Grid**: Lưới 3 cột `grid-template-columns: repeat(3, 1fr)`, khoảng cách `20px`, `align-items: stretch` giúp 3 thẻ luôn cao bằng nhau.
  - **CSS Flexbox**: Bố cục cột dọc trong từng `.plan` kết hợp `.features { flex: 1; }` để đẩy nút hành động nằm thẳng hàng dưới đáy thẻ.
  - **Hiệu ứng làm nổi bật & tương tác**: `.plan.hot` dùng viền `2px solid #4f46e5`, `transform: translateY(-10px)`, `box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22)`; hỗ trợ chuyển động mượt khi rê chuột và viền `:focus-visible`.
  - **Responsive Design**: `@media (max-width: 768px)` chuyển lưới về 1 cột và bỏ `translateY` của gói Pro; bổ sung `@media (max-width: 480px)` và `@media (prefers-reduced-motion: reduce)`.

## 3. Cấu trúc thư mục

```text
ex24/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex24` bằng **Visual Studio Code**.
2. Nhấp chuột phải vào `index.html` và chọn **Open with Live Server**, hoặc mở trực tiếp tệp `ex24/index.html` bằng trình duyệt web (Chrome, Edge, Firefox).
3. Rê chuột vào các thẻ gói dịch vụ hoặc thu hẹp cửa sổ trình duyệt xuống `<= 768px` để kiểm tra bố cục 1 cột đáp ứng.

## 5. Kết quả thực hiện

- Hoàn thiện bảng giá 3 gói dịch vụ:
  - **Starter** (`CƠ BẢN`): giá `0 đ`, gồm `12 bài HTML/CSS`, `Video hướng dẫn`, `Hỗ trợ qua email`, nút *Bắt đầu*.
  - **Pro** (`PHỔ BIẾN NHẤT` – thẻ `.plan.hot` ở giữa): giá `499 k/tháng`, gồm `30 bài HTML/CSS/JS`, `Bootstrap 6`, `Chấm bài + phản hồi`, `Hỗ trợ 1-1`, nút *Đăng ký ngay* nền tím chàm `#4f46e5` chữ trắng.
  - **Team** (`NÂNG CAO`): giá `1.2 tr/tháng`, gồm `Mọi quyền lợi gói Pro`, `Dự án nhóm`, `Mentor riêng`, nút *Liên hệ*.
- Cả 3 thẻ có chiều cao bằng nhau nhờ `align-items: stretch` kết hợp Flexbox dọc và `.features { flex: 1; }`, giúp 3 nút hành động nằm thẳng hàng dưới đáy thẻ.
- Gói Pro nổi bật rõ rệt bằng viền `2px solid #4f46e5`, nâng thẻ `translateY(-10px)` và đổ bóng `0 18px 40px rgba(79, 70, 229, 0.22)`.
- Trên màn hình `<= 768px`, lưới tự chuyển thành 1 cột căn giữa và bỏ `translateY` của gói Pro để tránh chồng lấn.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài tập tuân thủ hoàn toàn yêu cầu sử dụng CSS3 thuần (không nạp Bootstrap) và đã cập nhật nội dung gói Pro thành **Bootstrap 6** theo đề bài mới nhất.
- Thư mục `images/` chỉ chứa ảnh chụp giao diện kết quả `avatar.jpg` phục vụ hiển thị trong `README.md`; trang web không sử dụng hình ảnh bên ngoài.
