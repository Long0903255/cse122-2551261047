# ex16 – Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## 1. Giới thiệu

Bài tập xây dựng ứng dụng **Quản lý danh sách việc cần làm (To-do List)** tương tác hoàn toàn phía trình duyệt bằng JavaScript. Người dùng có thể thêm công việc mới (bấm nút hoặc nhấn phím Enter), đánh dấu hoàn thành / bỏ hoàn thành, xóa từng công việc và theo dõi số việc chưa hoàn thành được cập nhật tức thì ở chân ứng dụng.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc semantic với `<main>`, `<article class="ung-dung">`, `<header>`, biểu mẫu `<form class="thanh-nhap">`, danh sách `<ul>` và chân trang `<footer class="chan-trang" aria-live="polite">`.
- **CSS3**:
  - Khai báo biến màu trong `:root` cho màu chủ đạo tím `#6d28d9`, màu nút xóa hồng/đỏ `#fde2e2` / `#b91c1c`, trạng thái hoàn thành và hiệu ứng hover/focus.
  - Bố cục Flexbox căn chỉnh khung nhập liệu và từng dòng công việc, đường ngăn nét đứt `1px dashed #ede9fe`.
  - Media Query (`@media (max-width: 520px)` và `@media (max-width: 380px)`) đảm bảo giao diện gọn gàng trên màn hình điện thoại.
- **JavaScript (ES6)**:
  - Quản lý trạng thái danh sách công việc bằng mảng đối tượng (`id`, `ten`, `done`) và kết xuất DOM an toàn qua `document.createElement`, `DocumentFragment` và `textContent`.
  - Xử lý sự kiện `submit` biểu mẫu (cắt khoảng trắng thừa, bỏ qua chuỗi rỗng, tự xóa trắng ô nhập sau khi thêm), bật/tắt trạng thái `.done` (kèm hỗ trợ bàn phím `Enter`/`Space` trên ô kiểm) và xóa mục với `event.stopPropagation()`.
  - Tự động tính và cập nhật bộ đếm *"Còn X việc chưa hoàn thành"* sau mọi thao tác.

## 3. Cấu trúc thư mục

```text
ex16/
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

1. Mở thư mục `ex16` bằng **Visual Studio Code**.
2. Chạy bằng tiện ích **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex16/index.html` trên trình duyệt web.
3. Nhập tên công việc mới và nhấn **Thêm** (hoặc phím **Enter**), bấm vào từng dòng để đánh dấu hoàn thành, hoặc bấm **Xoá** để gỡ khỏi danh sách.

## 5. Kết quả thực hiện

- **Khung ứng dụng (`.ung-dung`)**: Rộng tối đa `600px`, nền `#ffffff`, bo góc `12px`, `overflow: hidden`, đổ bóng `0 14px 34px rgba(0, 0, 0, 0.1)`.
- **Thanh tiêu đề (`<header>`)**: Nền tím đậm `#6d28d9`, chữ trắng, hiển thị tiêu đề *"Danh sách việc cần làm"* và mô tả phụ.
- **Danh sách công việc (`<ul>`)**: Khởi tạo sẵn 3 việc mẫu (1 việc đã hoàn thành có ô kiểm tô tím `#6d28d9` và chữ gạch ngang `#9ca3af`, 2 việc chưa hoàn thành), mỗi dòng có nút **Xoá** (`#fde2e2` / `#b91c1c`) và tự hiển thị thông báo trống khi xóa hết.
- **Chân danh sách (`.chan-trang`)**: Hiển thị bộ đếm *"Còn 2 việc chưa hoàn thành"* và tự cập nhật theo thời gian thực.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài tập thực hành quản lý state dạng mảng kết hợp cập nhật DOM có tổ chức và kiểm soát sự kiện nổi bọt (`stopPropagation`) khi nút xóa nằm bên trong dòng công việc.
- Đề bài không sử dụng ảnh ngoài; thư mục `images/` chỉ chứa ảnh chụp giao diện thực tế `avatar.jpg`.
