# ex18 – Bài viết “Bông điên điển” & Danh sách ẩm thực 2 cột

## 1. Giới thiệu

Bài tập trình bày trang bài viết ẩm thực **“Bông điên điển – Món ngon mùa nước nổi”** kết hợp hộp chuyên đề **“Hương vị miền Nam”** bằng HTML5 và CSS3 hiện đại. Điểm nhấn của bài là bố cục bài báo 2 cột (`2fr : 1fr`), chữ cái đầu rơi (Drop Cap) chỉ áp dụng riêng cho đoạn văn đầu tiên và danh sách 7 món đặc sản tự động chia thành 2 cột cân đối.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc semantic với `<main>`, `<article>`, tiêu đề 2 dòng `<h1>...<span>...</span></h1>`, `<figure>` chứa ảnh minh họa và `<aside class="hop-phu">` chứa danh sách `<ul>` gồm 7 đặc sản miền Nam.
- **CSS3**:
  - Biến màu trong `:root` cho tông cam đất `#e65100`, xanh lá `#2e7d32` và nền xanh nhạt `#f4fbf4`.
  - CSS Grid 2 cột (`grid-template-columns: 2fr 1fr`, `gap: 24px`) cho bố cục bài báo.
  - Pseudo-class & pseudo-element `.cot-bai p:first-of-type::first-letter` tạo hiệu ứng Drop Cap chữ `M` cỡ `3rem` màu `#e65100` chỉ trên đoạn văn đầu.
  - CSS Multi-column Layout (`columns: 2; column-gap: 32px;`) kết hợp `break-inside: avoid` chia đều 7 món thành 4 mục cột trái và 3 mục cột phải.
  - Media Query (`@media (max-width: 700px)` và `@media (max-width: 540px)`) chuyển bố cục về 1 cột gọn gàng trên màn hình nhỏ.

## 3. Cấu trúc thư mục

```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex18` bằng **Visual Studio Code**.
2. Chạy trang bằng **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex18/index.html` trên trình duyệt web.
3. Thu nhỏ cửa sổ trình duyệt để kiểm tra bố cục bài báo và danh sách đặc sản tự chuyển sang 1 cột trên thiết bị di động.

## 5. Kết quả thực hiện

- **Tiêu đề chính (`<h1>`)**: Hai dòng màu cam đậm `#e65100`, dòng trên cỡ `30px` in đậm, dòng dưới `<span>` cỡ `0.6em` nét thường.
- **Khung bài báo (`.cot-bai`)**: Cột trái gồm 2 đoạn văn đúng nội dung đề bài với chữ cái đầu `M` phóng to `3rem`; cột phải hiển thị ảnh thật `images/Diendien.jpg` bo góc `8px`.
- **Hộp Hương vị miền Nam (`.hop-phu`)**: Viền xanh lá `2px solid #2e7d32`, nền `#f4fbf4`, tiêu đề xanh in nghiêng và danh sách 7 món đặc sản chia 2 cột rõ ràng.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài tập chỉ sử dụng HTML5 và CSS3 (không yêu cầu JavaScript).
- **Nguồn hình ảnh**: Ảnh hoa điên điển (`images/Diendien.jpg`, loài *Sesbania javanica*) được tải về cục bộ từ **Wikimedia Commons** (giấy phép mở Creative Commons).
