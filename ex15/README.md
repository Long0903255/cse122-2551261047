# ex15 – Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## 1. Giới thiệu

Bài tập xây dựng ứng dụng **máy tính bỏ túi (Calculator)** hoạt động thực tế ngay trên trình duyệt. Giao diện mô phỏng vỏ máy tính tối màu, màn hình hiển thị 2 dòng (biểu thức đang nhập và kết quả cỡ lớn) cùng bàn phím lưới 4 cột × 5 hàng hỗ trợ thao tác chuột và bàn phím vật lý.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc trang chuẩn với `<main>`, khung máy tính `.may-tinh`, màn hình `.man-hinh` (`.phep-tinh`, `.ket-qua`) và lưới nút bấm `.luoi-phim` sử dụng `data-*` để phân tách hành động.
- **CSS3**:
  - Biến màu trong `:root` cho vỏ máy, màn hình LCD và 4 nhóm màu phím chức năng.
  - CSS Grid 4 cột (`grid-template-columns: repeat(4, 1fr)`, `gap: 9px`) và quy tắc `grid-column: span 2` cho nút số `0` (`.rong`).
  - Hiệu ứng phản hồi khi di chuột/bấm phím và Media Query (`@media (max-width: 400px)`) tối ưu hiển thị trên điện thoại màn hình nhỏ.
- **JavaScript (ES6)**:
  - Bộ tách token (`tachToken`) và bộ phân tích cú pháp đệ quy (`tinhBieuThucAnToan`) tính giá trị biểu thức toán học an toàn **không dùng `eval()`**, hỗ trợ đúng thứ tự ưu tiên `+`, `−`, `×`, `÷`, `%`, dấu ngoặc `( )`, số âm và số thập phân.
  - Xử lý an toàn lỗi cú pháp và phép chia cho `0`, đồng thời hỗ trợ gõ trực tiếp từ bàn phím (`0–9`, `+ - * / %`, `( )`, `Enter`, `Backspace`, `Escape`).

## 3. Cấu trúc thư mục

```text
ex15/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex15` bằng **Visual Studio Code**.
2. Chạy trang bằng **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex15/index.html` trên trình duyệt web.
3. Nhập biểu thức bằng các phím trên màn hình hoặc bàn phím máy tính, nhấn `=` (hoặc `Enter`) để xem kết quả và `C` (hoặc `Escape`) để xóa sạch.

## 5. Kết quả thực hiện

- **Vỏ máy tính (`.may-tinh`)**: Rộng tối đa `320px`, nền `#111827`, bo góc `16px`, đổ bóng sâu `0 20px 50px rgba(0, 0, 0, 0.5)`.
- **Màn hình hiển thị (`.man-hinh`)**: Nền xanh rêu tối `#022c22`, chữ xanh lá sáng `#4ade80`, phông `"Courier New", monospace`, căn phải, dòng kết quả `.ket-qua` cỡ `34px`.
- **Bàn phím lưới 4 cột × 5 hàng (`.luoi-phim`)**: Phân biệt rõ 4 nhóm phím `.so` (`#25313f`), `.op` (`#0d6efd`), `.bang` (`#16a34a`), `.xoa` (`#dc2626`), nút `0` kéo dài 2 cột nhờ class `.rong`.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài tập chú trọng cách xây dựng bộ tính toán biểu thức an toàn bằng phân tích cú pháp thay vì dùng `eval()`, kết hợp thiết kế lưới CSS Grid chuẩn xác.
- Đề bài không sử dụng ảnh ngoài; thư mục `images/` chỉ chứa ảnh chụp giao diện kết quả `avatar.jpg`.
