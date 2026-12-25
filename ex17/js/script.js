const formDk = document.getElementById("form-dk");
const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");

const tbHoTen = document.getElementById("tb-ho-ten");
const tbEmail = document.getElementById("tb-email");
const tbMatKhau = document.getElementById("tb-mat-khau");
const tbXacNhan = document.getElementById("tb-xac-nhan");
const tbTong = document.getElementById("tb-tong");

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const datTrangThai = (inputEl, tbEl, hopLe, thongBao) => {
    inputEl.classList.remove("ok", "loi");
    tbEl.classList.remove("ok", "loi");

    if (hopLe) {
        inputEl.classList.add("ok");
        inputEl.setAttribute("aria-invalid", "false");
        tbEl.classList.add("ok");
        tbEl.textContent = "✓ Hợp lệ";
    } else {
        inputEl.classList.add("loi");
        inputEl.setAttribute("aria-invalid", "true");
        tbEl.classList.add("loi");
        tbEl.textContent = `✗ ${thongBao}`;
    }

    return hopLe;
};

const kiemTraGiaTriHoTen = (giaTri) => {
    const chuoi = giaTri.trim();
    if (!chuoi) {
        return { hopLe: false, thongBao: "Họ và tên không được để trống" };
    }
    if (chuoi.length < 2) {
        return { hopLe: false, thongBao: "Họ và tên phải có ít nhất 2 ký tự" };
    }
    return { hopLe: true, thongBao: "" };
};

const kiemTraGiaTriEmail = (giaTri) => {
    const chuoi = giaTri.trim();
    if (!chuoi) {
        return { hopLe: false, thongBao: "Email không được để trống" };
    }
    if (!chuoi.includes("@")) {
        return { hopLe: false, thongBao: "Email không hợp lệ (thiếu ký tự @)" };
    }
    const phanSau = chuoi.split("@")[1] || "";
    if (!phanSau || !phanSau.includes(".")) {
        return { hopLe: false, thongBao: "Email không hợp lệ (thiếu tên miền)" };
    }
    if (!REGEX_EMAIL.test(chuoi)) {
        return { hopLe: false, thongBao: "Email không đúng định dạng chuẩn (ví dụ: an.nv@tlu.edu.vn)" };
    }
    return { hopLe: true, thongBao: "" };
};

const kiemTraGiaTriMatKhau = (giaTri) => {
    if (!giaTri) {
        return { hopLe: false, thongBao: "Mật khẩu không được để trống" };
    }
    if (giaTri.length < 6) {
        return { hopLe: false, thongBao: "Mật khẩu phải có ít nhất 6 ký tự" };
    }
    return { hopLe: true, thongBao: "" };
};

const kiemTraGiaTriXacNhan = (giaTriXacNhan, giaTriMatKhau) => {
    if (!giaTriXacNhan) {
        return { hopLe: false, thongBao: "Vui lòng nhập lại mật khẩu xác nhận" };
    }
    if (giaTriXacNhan !== giaTriMatKhau) {
        return { hopLe: false, thongBao: "Mật khẩu xác nhận không khớp" };
    }
    return { hopLe: true, thongBao: "" };
};

const kiemTraHoTen = () => {
    const kq = kiemTraGiaTriHoTen(oHoTen.value);
    return datTrangThai(oHoTen, tbHoTen, kq.hopLe, kq.thongBao);
};

const kiemTraEmail = () => {
    const kq = kiemTraGiaTriEmail(oEmail.value);
    return datTrangThai(oEmail, tbEmail, kq.hopLe, kq.thongBao);
};

const kiemTraMatKhau = () => {
    const kq = kiemTraGiaTriMatKhau(oMatKhau.value);
    const hopLe = datTrangThai(oMatKhau, tbMatKhau, kq.hopLe, kq.thongBao);
    if (oXacNhan.value || oXacNhan.classList.contains("ok") || oXacNhan.classList.contains("loi")) {
        kiemTraXacNhan();
    }
    return hopLe;
};

const kiemTraXacNhan = () => {
    const kq = kiemTraGiaTriXacNhan(oXacNhan.value, oMatKhau.value);
    return datTrangThai(oXacNhan, tbXacNhan, kq.hopLe, kq.thongBao);
};

const xoaThongBaoTong = () => {
    tbTong.className = "tb-tong";
    tbTong.textContent = "";
};

oHoTen.addEventListener("input", () => {
    xoaThongBaoTong();
    kiemTraHoTen();
});

oEmail.addEventListener("input", () => {
    xoaThongBaoTong();
    kiemTraEmail();
});

oMatKhau.addEventListener("input", () => {
    xoaThongBaoTong();
    kiemTraMatKhau();
});

oXacNhan.addEventListener("input", () => {
    xoaThongBaoTong();
    kiemTraXacNhan();
});

formDk.addEventListener("submit", (event) => {
    event.preventDefault();

    const hopLeHoTen = kiemTraHoTen();
    const hopLeEmail = kiemTraEmail();
    const hopLeMatKhau = kiemTraMatKhau();
    const hopLeXacNhan = kiemTraXacNhan();

    if (hopLeHoTen && hopLeEmail && hopLeMatKhau && hopLeXacNhan) {
        tbTong.className = "tb-tong ok";
        tbTong.textContent = "✓ Đăng ký tài khoản thành công!";
        return;
    }

    tbTong.className = "tb-tong loi";
    tbTong.textContent = "✗ Vui lòng kiểm tra và sửa các trường báo lỗi ở trên.";

    const truongLoiDau = formDk.querySelector("input.loi");
    if (truongLoiDau) {
        truongLoiDau.focus();
    }
});
