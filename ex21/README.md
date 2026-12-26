# ex21 – Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## 1. Giới thiệu

Bài tập xây dựng trang cổng thông tin **“Hệ thống bài tập Lập trình Web”** chia giao diện thành **4 vùng rõ rệt** (Banner đầu trang, Menu dọc bên trái, Nội dung chính ở giữa và Quảng cáo bên phải) bằng kỹ thuật **CSS Grid Areas** hiện đại thay thế hoàn toàn thẻ `<frameset>` lỗi thời, kết hợp quy tắc `@media` tự động gộp về 1 cột trên thiết bị di động.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc semantic gồm `<div class="khung-4-vung">`, `<header class="banner">`, `<nav class="menu-doc">`, `<main>` (chứa thanh menu con `.hop-vang` và khung nội dung `.khung-nd`) và `<aside class="quang-cao">`, kèm đầy đủ `aria-label` và `aria-current="page"`.
- **CSS3**:
  - Biến màu trong `:root` cho tông đỏ chủ đạo `#c62828` → `#8e0000` và hộp menu vàng `#ffe082`.
  - Bản đồ vùng CSS Grid (`grid-template-columns: 200px 1fr 160px`, `grid-template-areas: "banner banner banner" "menu main qc"`) gán trực tiếp `grid-area` cho 4 vùng.
  - Flexbox sắp xếp logo/tiêu đề banner, danh sách menu con ngang và cột quảng cáo dọc.
  - Media Query responsive (`@media (max-width: 860px)` và `@media (max-width: 640px)`) chuyển bố cục 4 vùng về 1 cột liền mạch trên màn hình nhỏ cùng `@media (prefers-reduced-motion: reduce)`.

## 3. Cấu trúc thư mục

```text
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    ├── Qcao02.gif
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex21` bằng **Visual Studio Code**.
2. Chạy trang bằng **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex21/index.html` trên trình duyệt web.
3. Thay đổi kích thước trình duyệt xuống dưới `860px` và `640px` để quan sát `grid-template-areas` tự tái cấu trúc bố cục về 2 cột rồi 1 cột.

## 5. Kết quả thực hiện

- **Vùng Banner (`.banner`)**: Kéo dài 3 cột, nền đỏ `#c62828` kết hợp ảnh nền `images/Nen_banner.jpg`, logo `images/LogoTT.gif` bên trái và tiêu đề *"Hệ thống bài tập Lập trình Web"*.
- **Vùng Menu dọc (`.menu-doc`)**: Rộng `200px`, nền chuyển sắc `#c62828` → `#8e0000`, gồm 4 mục học phần có đường kẻ phân cách mờ và hiệu ứng hover mượt.
- **Vùng Nội dung chính (`<main>`)**: Chiếm phần rộng `1fr`, gồm tiêu đề *"Bài tập HTML cơ bản"*, hộp màu vàng `#ffe082` chứa thanh menu con nằm ngang và khung hiển thị nội dung mẫu.
- **Vùng Quảng cáo (`.quang-cao`)**: Rộng `160px`, sắp xếp dọc 2 banner `images/Qcao01.gif` và `images/Qcao02.gif`.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài tập chỉ sử dụng HTML5 và CSS3 (không dùng `<frameset>` và không yêu cầu JavaScript).
- Các tài nguyên đồ họa (`LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`) được thiết kế đồng bộ và lưu cục bộ trong `ex21/images/` để chạy ổn định ngoại tuyến.
