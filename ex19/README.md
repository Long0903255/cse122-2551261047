# ex19 – Trang địa danh “Mũi Né – Huyền bí và quyến rũ”

## 1. Giới thiệu

Bài tập xây dựng trang giới thiệu địa danh **“Mũi Né – Huyền bí và quyến rũ”** (Phan Thiết, Bình Thuận) bằng HTML5 và CSS3. Trang áp dụng bố cục lưới 2 cột (ảnh trái `300px` – nội dung phải `1fr`), tiêu đề màu vàng đồng có bóng đổ kép (`text-shadow`), khung văn bản viền nét đứt màu cam và nhấn nổi bật các từ khóa địa danh bằng màu đỏ đậm.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc semantic với `<main>`, `<article class="bai-viet">`, `<figure>` chứa ảnh đồi cát, `<div class="noi-dung">` chứa 2 đoạn giới thiệu và `<span class="nhan-do">` làm nổi bật địa danh.
- **CSS3**:
  - Biến màu trong `:root` cho màu vàng đồng `#c9a227`, viền nét đứt `#e07b00` và từ khóa nhấn `#c62828`.
  - CSS Grid 2 cột (`grid-template-columns: 300px 1fr`, `gap: 28px`, `max-width: 880px`).
  - Hiệu ứng bóng đổ kép `text-shadow: 1px 1px 0 #ffffff, 2px 2px 4px rgba(0, 0, 0, 0.25)` cho `<h1>` và `box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2)` cho ảnh đồi cát bo góc `8px`.
  - Khung viền nét đứt `border: 2px dashed #e07b00` bo góc `8px`, `padding: 20px`.
  - Media Query (`@media (max-width: 760px)` và `@media (max-width: 480px)`) tự xếp ảnh lên trên nội dung khi hiển thị trên màn hình nhỏ.

## 3. Cấu trúc thư mục

```text
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── muine.jpg
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex19` bằng **Visual Studio Code**.
2. Chạy trang bằng **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex19/index.html` trên trình duyệt web.
3. Thay đổi độ rộng cửa sổ trình duyệt để kiểm tra khả năng chuyển bố cục 2 cột sang 1 cột.

## 5. Kết quả thực hiện

- **Cột trái (`300px`)**: Ảnh thực tế đồi cát Bàu Trắng – Mũi Né (`images/muine.jpg`), bo góc `8px`, có bóng đổ mềm.
- **Cột phải (`1fr`)**: Tiêu đề *"Mũi Né – Huyền bí và quyến rũ"* màu vàng đồng `#c9a227` cỡ `28px` đổ bóng nổi khối; phía dưới là khung viền nét đứt `#e07b00` chứa 2 đoạn văn chuẩn theo đề, làm nổi bật **Phan Thiết** (lần xuất hiện đầu) và **Hòn Rơm** bằng màu đỏ `#c62828` in đậm.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài tập chỉ sử dụng HTML5 và CSS3 (không yêu cầu JavaScript).
- **Nguồn hình ảnh**: Ảnh đồi cát Bàu Trắng – Mũi Né (`images/muine.jpg`) được tải về cục bộ từ **Wikimedia Commons** (giấy phép mở Creative Commons).
