const formLich = document.getElementById("form-lich");
const inputNgay = document.getElementById("ngay");
const inputThang = document.getElementById("thang");
const inputNam = document.getElementById("nam");

const khungKetQua = document.getElementById("ket-qua");
const hienNam = khungKetQua.querySelector(".nam");
const hienThang = khungKetQua.querySelector(".thang");
const hienNgay = khungKetQua.querySelector(".ngay");
const hienThu = khungKetQua.querySelector(".thu");
const loiChao = document.getElementById("loi-chao");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

function capNhatLoiChao() {
    const gio = new Date().getHours();
    if (gio < 12) {
        loiChao.textContent = "Chào buổi sáng!";
    } else if (gio < 18) {
        loiChao.textContent = "Chào buổi chiều!";
    } else {
        loiChao.textContent = "Chào buổi tối!";
    }
}

function layTenThu(doiTuongNgay) {
    const chuoiThu = dinhDangThu.format(doiTuongNgay);
    return chuoiThu.charAt(0).toUpperCase() + chuoiThu.slice(1);
}

function kiemTraNgayHopLe(ngay, thang, nam) {
    const doiTuongNgay = new Date(nam, thang - 1, ngay);
    doiTuongNgay.setFullYear(nam);

    const hopLe =
        doiTuongNgay.getFullYear() === nam &&
        doiTuongNgay.getMonth() === thang - 1 &&
        doiTuongNgay.getDate() === ngay;

    return hopLe ? doiTuongNgay : null;
}

function hienThiLich(ngay, thang, nam) {
    const doiTuongNgay = kiemTraNgayHopLe(ngay, thang, nam);
    if (!doiTuongNgay) {
        inputNgay.setCustomValidity("Ngày không tồn tại trong tháng và năm đã chọn.");
        inputNgay.reportValidity();
        return;
    }

    inputNgay.setCustomValidity("");
    hienNam.textContent = String(nam);
    hienThang.textContent = "Tháng " + thang;
    hienNgay.textContent = String(ngay);
    hienThu.textContent = layTenThu(doiTuongNgay);
}

function khoiTaoLich() {
    const homNay = new Date();
    const ngay = homNay.getDate();
    const thang = homNay.getMonth() + 1;
    const nam = homNay.getFullYear();

    inputNgay.value = ngay;
    inputThang.value = thang;
    inputNam.value = nam;

    hienThiLich(ngay, thang, nam);
    capNhatLoiChao();
}

[inputNgay, inputThang, inputNam].forEach(function (oNhap) {
    oNhap.addEventListener("input", function () {
        inputNgay.setCustomValidity("");
    });
});

formLich.addEventListener("submit", function (event) {
    event.preventDefault();

    const ngay = parseInt(inputNgay.value, 10);
    const thang = parseInt(inputThang.value, 10);
    const nam = parseInt(inputNam.value, 10);

    if (Number.isNaN(ngay) || Number.isNaN(thang) || Number.isNaN(nam)) {
        return;
    }

    hienThiLich(ngay, thang, nam);
    capNhatLoiChao();
});

khoiTaoLich();
