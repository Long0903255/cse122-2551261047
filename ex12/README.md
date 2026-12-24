# ex12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## 1. Giới thiệu

Bài tập xây dựng trang web mô phỏng một **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu theo **Ngày – Tháng – Năm**. Khi mở trang, ứng dụng tự động hiển thị ngày hiện hành cùng lời chào theo khung giờ của hệ thống; khi người dùng nhập ngày bất kỳ và bấm **In lịch** (hoặc nhấn phím Enter), tờ lịch cập nhật thứ trong tuần ngay lập tức mà không tải lại trang.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc trang chuẩn với `<main>`, khung tờ lịch `#ket-qua`, dòng lời chào `#loi-chao` và biểu mẫu `#form-lich` có đầy đủ `<label>` gắn với từng `<input type="number">`.
- **CSS3**:
  - Khai báo biến màu trong `:root` giúp đồng bộ giao diện và dễ bảo trì.
  - Bố cục Flexbox căn giữa trang và sắp xếp biểu mẫu tra cứu.
  - Ảnh nền lặp `images/Nen.gif` kết hợp hộp nội dung bán trong suốt (`rgba(255, 255, 255, 0.94)`) và đổ bóng mềm.
  - Media Query (`@media (max-width: 480px)`) tự động xuống dòng hợp lý trên màn hình điện thoại.
- **JavaScript (ES6)**:
  - Khởi tạo đối tượng `new Date(nam, thang - 1, ngay)` và đối chiếu tính hợp lệ của ngày thực tế (như năm nhuận và số ngày của từng tháng).
  - Sử dụng `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` để hiển thị chính xác thứ tiếng Việt.
  - Xử lý sự kiện `submit` với `event.preventDefault()` và cập nhật lời chào theo `new Date().getHours()`.

## 3. Cấu trúc thư mục

```text
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex12` bằng **Visual Studio Code**.
2. Chạy bằng tiện ích **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex12/index.html` bằng trình duyệt web (Chrome, Edge, Firefox).
3. Thay đổi các giá trị **Ngày**, **Tháng**, **Năm** trong khung màu xanh rồi bấm **In lịch** để xem kết quả.

## 5. Kết quả thực hiện

- **Tờ lịch bloc (`#ket-qua`)**: Nền trắng `#ffffff`, viền `1px solid #cccccc`, gồm 4 dòng căn giữa: Năm (`#c62828`, `14px`), Tháng (`#1565c0`, `18px`), Ngày (`#c62828`, `52px`, in đậm) và Thứ trong tuần (`#1565c0`, `18px`).
- **Dòng lời chào (`#loi-chao`)**: Chữ in nghiêng màu đỏ `#c62828` cỡ `17px`, tự đổi theo giờ máy tính (*Chào buổi sáng!* trước 12h, *Chào buổi chiều!* từ 12h–17h, *Chào buổi tối!* từ 18h trở đi).
- **Biểu mẫu tra cứu (`#form-lich`)**: Viền `2px solid #1565c0`, bo góc `8px`, hỗ trợ kiểm tra ngày không tồn tại (như `29/02/2026`, `31/04/2026`) và hiển thị thông báo trực tiếp trên ô nhập.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài thực hành rèn luyện cách làm việc với đối tượng `Date`, chuẩn hóa thứ trong tuần bằng `Intl.DateTimeFormat` và xử lý sự kiện biểu mẫu phía trình duyệt.
- Ảnh nền `images/Nen.gif` được tạo cục bộ dạng họa tiết lặp nhẹ để đảm bảo trang hiển thị ổn định cả khi không có kết nối mạng.
