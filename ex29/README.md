# ex29 – Bảng dữ liệu sinh viên & Phân trang

## 1. Giới thiệu

Bài tập thiết kế giao diện **Bảng kết quả học tập** theo chuẩn trang quản trị bằng **Bootstrap 6 (`6.0.0-alpha.2`)**, kết hợp bảng dữ liệu đáp ứng (**Tables**), huy hiệu trạng thái (**Badges**) và thanh phân trang (**Pagination**).

Giao diện hiển thị danh sách 5 sinh viên kèm mã sinh viên, lớp, điểm trung bình và huy hiệu phân loại *Đạt* / *Thi lại*, đồng thời hỗ trợ cuộn ngang an toàn trên màn hình nhỏ qua `.table-responsive` và chuyển trạng thái trang hoạt động khi người dùng bấm chọn trang 1, 2, 3.

## 2. Công nghệ sử dụng

- **HTML5**: Cấu trúc ngữ nghĩa `<main>`, `<section>`, `<table>` kèm `<caption class="visually-hidden">`, `<thead data-bs-theme="dark">`, thuộc tính `scope="col"` / `scope="row"`, `<nav aria-label>` và `aria-current="page"`.
- **Bootstrap 6 (`6.0.0-alpha.2`)** nạp qua jsDelivr CDN (`bootstrap.min.css` và `bootstrap.bundle.min.js` dạng `type="module"`):
  - Bảng dữ liệu: `.table-responsive`, `.table.table-striped.table-hover.align-middle`, `<thead data-bs-theme="dark">` (thay cho `.table-dark` ở v5).
  - Huy hiệu: `.badge.badge-lg.theme-primary` (*Học kỳ 2 - 2026*), `.badge.theme-success` (*Đạt*) và `.badge.theme-warning` (*Thi lại*).
  - Phân trang: `ul.pagination.justify-content-center.mb-0` với `.page-item`, `.page-link`, `.active`, `.disabled`.
- **JavaScript ES Module (nhúng trong `index.html`)**: Xử lý chuyển lớp `.active`, cập nhật `aria-current="page"` và trạng thái `.disabled` của nút **Trước** / **Sau** khi bấm chọn trang 1, 2, 3.
- **CSS3 tùy chỉnh (`css/style.css`)**: Biến `:root`, căn thẳng số liệu `tabular-nums`, bo tròn huy hiệu dạng pill, responsive `@media (max-width: 575.98px)` và `@media (prefers-reduced-motion: reduce)`.

## 3. Cấu trúc thư mục

```text
ex29/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── avatar.jpg
```

## 4. Cách chạy

1. Mở thư mục `ex29` bằng **Visual Studio Code** (cần kết nối Internet để nạp Bootstrap 6 từ CDN).
2. Mở `ex29/index.html` bằng **Live Server** hoặc trực tiếp trên trình duyệt web.
3. Thử rê chuột qua từng hàng dữ liệu, bấm chọn trang `1`, `2`, `3` / `Trước` / `Sau` để kiểm tra tương tác phân trang, và thu hẹp cửa sổ trình duyệt xuống `<= 575px` để thấy thanh cuộn ngang của `.table-responsive`.

## 5. Kết quả thực hiện

- Xây dựng khung `.card.shadow-sm > .card-body.p-7` trên nền `body.bg-1` với thanh tiêu đề gồm `h4.fw-bold.mb-0` (**Bảng kết quả học tập**) bên trái và huy hiệu `.badge.badge-lg.theme-primary` (**Học kỳ 2 - 2026**) bên phải.
- Thiết kế bảng dữ liệu đáp ứng `.table-responsive > table.table.table-striped.table-hover.align-middle` có đầu bảng tối màu `<thead data-bs-theme="dark">` gồm 6 cột (`#`, `Mã SV`, `Họ và tên`, `Lớp`, `Điểm TB`, `Trạng thái`) và 5 sinh viên đầy đủ theo đề bài (4 huy hiệu `.badge.theme-success` *Đạt* và 1 huy hiệu `.badge.theme-warning` *Thi lại*).
- Bố trí thanh phân trang căn giữa `ul.pagination.justify-content-center.mb-0` gồm **Trước** (`.disabled`), trang **1** (`.active`, `aria-current="page"`), **2**, **3** và **Sau**, kèm đoạn `<script type="module">` cập nhật trạng thái trang đang chọn khi bấm.
- Đã kiểm tra cuộn ngang `.table-responsive` hoạt động trơn tru trên màn hình hẹp không làm vỡ khung trang.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.jpg)

## 6. Thông tin sinh viên

- Họ và tên: Nguyễn Thành Long
- Mã sinh viên: 2551261047
- Lớp: 67TTNT2
- Môn học: Web Programming

## 7. Ghi chú

- Bài tập áp dụng đầy đủ chuẩn Bootstrap 6 mới (dùng `data-bs-theme="dark"` trên `<thead>` thay `.table-dark`, dùng `theme-*` thay `text-bg-*`, dùng `bg-1`, `p-7`, `mb-5`).
- Thư mục `images/` chỉ chứa ảnh chụp sản phẩm `avatar.jpg` phục vụ trình bày trong `README.md`.
