# ex10 – Biểu mẫu liên hệ khách hàng

## 1. Giới thiệu

Bài thực hành xây dựng trang biểu mẫu liên hệ khách hàng bằng HTML5 và CSS3. Website cho phép người dùng nhập thông tin cá nhân, lựa chọn chủ đề và gửi nội dung liên hệ.

Giao diện được thiết kế theo bố cục hai cột trên màn hình rộng và tự động chuyển thành một cột trên màn hình nhỏ, đảm bảo tính responsive và thuận tiện khi sử dụng trên nhiều thiết bị.

## 2. Công nghệ sử dụng

- **HTML5:** Xây dựng cấu trúc biểu mẫu với các thẻ `<form>`, `<label>`, `<input>`, `<select>`, `<textarea>` và các thành phần HTML liên quan.
- **CSS3:** Thiết kế giao diện, màu sắc, kiểu chữ, khoảng cách, bố cục hai cột và hiệu ứng trình bày.
- **Responsive Design:** Sử dụng Media Queries để điều chỉnh bố cục phù hợp với kích thước màn hình khác nhau.
- **Form Controls:** Sử dụng các trường nhập liệu, lựa chọn chủ đề, checkbox đồng ý nhận email phản hồi và các nút chức năng.

## 3. Cấu trúc thư mục

```text
ex10/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
└── images/
    ├── avatar.png
```

## 4. Cách chạy chương trình

1. Mở thư mục `ex10` bằng Visual Studio Code.
2. Kiểm tra các hình ảnh trong thư mục `images`.
3. Mở file `index.html` bằng trình duyệt web.
4. Có thể sử dụng tiện ích Live Server để chạy chương trình và tự động tải lại khi chỉnh sửa mã nguồn.

## 5. Kết quả thực hiện

Trang web biểu mẫu liên hệ khách hàng được xây dựng với các chức năng và nội dung:

- **Họ và tên:** Cho phép người dùng nhập họ tên cá nhân.
- **Email:** Nhập địa chỉ email để nhận thông tin phản hồi.
- **Số điện thoại:** Nhập số điện thoại liên hệ.
- **Chủ đề liên hệ:** Lựa chọn chủ đề phù hợp với nội dung cần trao đổi.
- **Nội dung liên hệ:** Nhập thông tin, câu hỏi hoặc yêu cầu gửi đến hệ thống.
- **Đồng ý nhận email phản hồi:** Sử dụng checkbox để lựa chọn nhận thông tin phản hồi qua email.
- **Nút gửi:** Cho phép gửi biểu mẫu.
- **Nút nhập lại:** Xóa dữ liệu đã nhập và đưa biểu mẫu về trạng thái ban đầu.
- **Bố cục responsive:** Các trường nhập liệu được sắp xếp thành hai cột trên màn hình rộng và một cột trên màn hình nhỏ.

### Ảnh kết quả

![Ảnh kết quả](images/avatar.png)

## 6. Thông tin sinh viên

- **Họ và tên:** Nguyễn Thành Long
- **Mã sinh viên:** 2551261047
- **Lớp:** 67TTNT2
- **Môn học:** Webprogramming

## 7. Ghi chú

Đây là sản phẩm phục vụ học tập và thực hành HTML/CSS.

Biểu mẫu hiện là giao diện tĩnh, chưa kết nối với máy chủ hoặc dịch vụ xử lý dữ liệu. Các chức năng gửi thông tin chưa thực hiện việc lưu trữ dữ liệu thực tế.
