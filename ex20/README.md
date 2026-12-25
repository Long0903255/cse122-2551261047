# ex20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## 1. Giới thiệu

Bài tập xây dựng ứng dụng web **Phòng thí nghiệm hiệu ứng hình ảnh** nâng cấp bài tập bộ lọc ảnh cũ lên chuẩn **CSS3 Filter, Transform và SVG Filter** hiện đại. Người dùng có thể thử nghiệm trực tiếp **13 hiệu ứng đồ họa** (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`) lên ảnh hoa hồng kèm hiệu ứng chuyển đổi mượt mà.

## 2. Công nghệ sử dụng

- **HTML5 & SVG**:
  - Khung trưng bày `.khung-anh`, thanh điều khiển `.thanh-nut` gồm 13 nút hiệu ứng có `aria-pressed` và vùng thông báo `aria-live="polite"`.
  - Bộ lọc SVG nội tuyến `<filter id="song">` sử dụng `feTurbulence` và `feDisplacementMap` để tạo hiệu ứng gợn sóng (`Wave`).
- **CSS3**:
  - Biến màu trong `:root` cho giao diện phòng thí nghiệm nền tối `#0f1419` / `#1c2226` và nút kích hoạt xanh `#0d6efd`.
  - Chữ nghệ thuật *"Special For You"* in nghiêng ánh kim chuyển sắc bằng `linear-gradient` kết hợp `background-clip: text`.
  - Đầy đủ 13 lớp hiệu ứng sử dụng `filter` (`grayscale`, `invert`, `drop-shadow`, `blur`, `url(#song)`, `contrast`, `brightness`, `opacity`) và `transform` (`scaleX(-1)`, `scaleY(-1)`, `skewX(6deg)`), có `transition` mượt và hỗ trợ `@media` responsive cùng `prefers-reduced-motion`.
- **JavaScript (ES6)**:
  - Quản lý danh sách 13 lớp hiệu ứng, mặc định chọn `Gray` khi mở trang, chuyển hiệu ứng ngay khi bấm nút, đồng bộ `aria-pressed` / `aria-live` và hỗ trợ điều hướng bằng phím mũi tên trái/phải.

## 3. Cấu trúc thư mục

```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── hoahong.gif
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex20` bằng **Visual Studio Code**.
2. Chạy trang bằng **Live Server** (chuột phải vào `index.html` → chọn **Open with Live Server**) hoặc mở trực tiếp tệp `ex20/index.html` trên trình duyệt web.
3. Nhấn vào từng nút trong thanh 13 hiệu ứng (hoặc dùng phím mũi tên `←`/`→` sau khi focus nút) để quan sát hiệu ứng thay đổi trực tiếp trên ảnh.
