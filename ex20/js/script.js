const anhMau = document.getElementById("anh-mau");
const thanhNut = document.getElementById("thanh-nut");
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
