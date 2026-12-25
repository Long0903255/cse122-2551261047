const anhMau = document.getElementById("anh-mau");
const thanhNut = document.getElementById("thanh-nut");
const trangThaiLoc = document.getElementById("trang-thai-loc");
const danhSachNut = Array.from(thanhNut.querySelectorAll(".nut"));

const DANH_SACH_HIEU_UNG = [
    "fx-gray",
    "fx-xray",
    "fx-invert",
    "fx-fliph",
    "fx-flipv",
    "fx-glow",
    "fx-shadow",
    "fx-bold-shadow",
    "fx-drop-shadow",
    "fx-blur",
    "fx-wave",
    "fx-mask",
    "fx-alpha"
];

const xoaHieuUngCu = () => {
    DANH_SACH_HIEU_UNG.forEach((tenLop) => {
        anhMau.classList.remove(tenLop);
    });
};

const apDungHieuUng = (nutChon) => {
    const tenHieuUng = nutChon.dataset.hieuUng;
    if (!tenHieuUng || !DANH_SACH_HIEU_UNG.includes(tenHieuUng)) {
        return;
    }

    xoaHieuUngCu();
    anhMau.classList.add(tenHieuUng);

    danhSachNut.forEach((nut) => {
        const dangChon = nut === nutChon;
        nut.classList.toggle("dang-chon", dangChon);
        nut.setAttribute("aria-pressed", String(dangChon));
    });

    if (trangThaiLoc) {
        trangThaiLoc.textContent = `Đang áp dụng hiệu ứng: ${nutChon.textContent.trim()}`;
    }
};

const khoiTaoMacDinh = () => {
    const nutMacDinh = thanhNut.querySelector('.nut[data-hieu-ung="fx-gray"]') || danhSachNut[0];
    if (nutMacDinh) {
        apDungHieuUng(nutMacDinh);
    }
};

khoiTaoMacDinh();

thanhNut.addEventListener("click", (event) => {
    const nutChon = event.target.closest(".nut");
    if (!nutChon) {
        return;
    }
    apDungHieuUng(nutChon);
});

thanhNut.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
        return;
    }

    const viTriHienTai = danhSachNut.indexOf(document.activeElement);
    if (viTriHienTai === -1) {
        return;
    }

    event.preventDefault();
    const buoc = event.key === "ArrowRight" ? 1 : -1;
    const viTriMoi = (viTriHienTai + buoc + danhSachNut.length) % danhSachNut.length;
    const nutMoi = danhSachNut[viTriMoi];

    nutMoi.focus();
    apDungHieuUng(nutMoi);
});
