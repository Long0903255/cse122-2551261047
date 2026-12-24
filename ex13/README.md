# ex13 – Đồng hồ số điện tử thời gian thực (setInterval)

## 1. Giới thiệu

Bài tập xây dựng ứng dụng **đồng hồ số điện tử thời gian thực** hiển thị giờ, phút, giây theo định dạng `hh:mm:ss` bằng bộ ảnh chữ số LED 7 thanh (`00.gif` đến `09.gif`), ngăn cách bởi 2 ảnh dấu hai chấm nhấp nháy (`haicham.gif`), kèm hộp lời chào tự động thay đổi theo khung giờ thực tế của máy tính.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc trang chuẩn với `<main>`, khung đồng hồ LED `#dong-ho` chứa 8 thẻ `<img>` và khung lời chào `#loi-chao`.
- **CSS3**:
  - Biến CSS trong `:root` cho màu nền, màu chữ và hiệu ứng đổ bóng.
  - Flexbox sắp xếp các chữ số LED trên cùng hàng ngang trong khung nền đen `#000000` bo góc `8px`.
  - Media Query (`@media (max-width: 480px)`) co giãn chiều cao chữ số LED và kích thước hộp lời chào trên màn hình nhỏ.
- **JavaScript (ES6)**:
  - Đối tượng `Date` lấy giờ, phút, giây hiện tại của hệ thống.
  - Phép tách chữ số hàng chục (`Math.floor(giaTri / 10)`) và hàng đơn vị (`giaTri % 10`) để ánh xạ sang ảnh `images/00.gif`–`images/09.gif`.
  - Gọi hàm `capNhat()` ngay khi tải trang và duy trì cập nhật mỗi giây bằng `setInterval(capNhat, 1000)`.

## 3. Cấu trúc thư mục

```text
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif
    ├── 01.gif
    ├── 02.gif
    ├── 03.gif
    ├── 04.gif
    ├── 05.gif
    ├── 06.gif
    ├── 07.gif
    ├── 08.gif
    ├── 09.gif
    ├── haicham.gif
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex13` bằng **Visual Studio Code**.
2. Khởi chạy bằng tiện ích **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex13/index.html` trên trình duyệt web.
3. Quan sát đồng hồ tự động nhảy từng giây và lời chào cập nhật tương ứng với giờ hệ thống.

## 5. Kết quả thực hiện

- **Khung đồng hồ LED (`#dong-ho`)**: Nền đen `#000000`, bo góc `8px`, `padding: 10px 14px`, hiển thị 8 ảnh (`6` chữ số LED và `2` dấu hai chấm nhấp nháy) có chiều cao chuẩn `52px`.
- **Khung lời chào (`#loi-chao`)**: Nền trắng `#ffffff`, chữ nghiêng màu đỏ `#c62828` cỡ `22px`, hiển thị *Chào buổi sáng!* (trước 12h), *Chào buổi chiều!* (12h–17h) hoặc *Chào buổi tối!* (từ 18h trở đi).
- **Chạy tự động**: Đồng hồ cập nhật ngay khi trang được mở mà không cần thao tác bấm nút.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bộ ảnh LED 7 thanh (`00.gif`–`09.gif`) và ảnh dấu hai chấm động 2 khung hình (`haicham.gif`) được lưu cục bộ trong `ex13/images/`, đảm bảo hoạt động ổn định khi chạy ngoại tuyến.
- Bài tập thực hành thao tác DOM định kỳ với `setInterval` và tách chữ số trong JavaScript.
