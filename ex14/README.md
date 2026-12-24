# ex14 – Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## 1. Giới thiệu

Bài tập xây dựng trang web chuyên đề giới thiệu **6 kỳ quan thiên nhiên nổi tiếng của Việt Nam** (Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc, Fansipan, Đồng bằng sông Cửu Long và Động Phong Nha) theo bố cục lưới thẻ 3 cột × 2 hàng. Toàn bộ 6 thẻ kỳ quan được kết xuất tự động từ mảng dữ liệu đối tượng trong JavaScript nhằm tách biệt dữ liệu và giao diện trình bày.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc trang chuẩn với `<header>`, `<main>`, đoạn dẫn nhập `.dan-nhap`, vùng lưới `.luoi-ky-quan` và các thẻ `<article class="the">` được sinh động qua DOM.
- **CSS3**:
  - Biến CSS trong `:root` quản lý bảng màu xanh lá – vàng đặc trưng và màu viền.
  - CSS Grid (`grid-template-columns: repeat(3, 1fr)`, `gap: 18px`) kết hợp `object-fit: cover` cho ảnh chiều cao cố định `150px` có viền đáy nhấn `3px solid #2e7d32`.
  - Media Query (`@media (max-width: 820px)` chuyển 2 cột và `@media (max-width: 540px)` chuyển 1 cột) đảm bảo hiển thị tốt trên máy tính bảng và điện thoại.
- **JavaScript (ES6)**:
  - Khai báo mảng đối tượng `danhSachKyQuan` chứa số thứ tự, tên, mô tả và đường dẫn ảnh cục bộ.
  - Tạo phần tử DOM bằng `document.createElement` và `DocumentFragment` để kết xuất 6 thẻ kỳ quan vào `#luoi-ky-quan`.

## 3. Cấu trúc thư mục

```text
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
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

1. Mở thư mục `ex14` bằng **Visual Studio Code**.
2. Chạy bằng tiện ích **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex14/index.html` bằng trình duyệt web.
3. Thay đổi kích thước cửa sổ trình duyệt để kiểm tra khả năng tự điều chỉnh lưới 3 cột → 2 cột → 1 cột.

## 5. Kết quả thực hiện

- **Dải tiêu đề (`<header>`)**: Nền xanh lá đậm `#2e7d32`, chữ vàng tươi `#ffeb3b`, căn giữa, `padding: 18px`.
- **Đoạn dẫn nhập (`.dan-nhap`)**: Chữ xanh đậm `#1b5e20`, in nghiêng, có đường kẻ ngăn cách `#e0e6df` phía dưới.
- **Lưới 6 kỳ quan (`.luoi-ky-quan`)**: Hiển thị đầy đủ 6 thẻ `<article class="the">` đánh số từ `1.` đến `6.`, viền `1px solid #e0e6df`, bo góc `8px`, ảnh cao `150px` không méo tỷ lệ kèm viền đáy `3px solid #2e7d32`.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài thực hành tập trung vào kỹ thuật kết xuất giao diện thẻ từ mảng dữ liệu đối tượng JavaScript kết hợp lưới CSS Grid responsive.
- **Nguồn hình ảnh**: Ảnh `1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg`, `4-fansipan.jpg` và `5-mekong.jpg` được tải về cục bộ từ **Wikimedia Commons** (giấy phép mở Creative Commons); ảnh `2-son-doong.jpg` và `6-phong-nha.jpg` sử dụng từ bộ ảnh thực hành đã lưu trong repository.
