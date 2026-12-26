const nutCheDo = document.getElementById("nut-che-do");
const trangThaiEl = document.getElementById("trang-thai");
const KHOA_LUU_CHE_DO = "ex22-che-do-toi";

const luuCheDo = (laToi) => {
    try {
        localStorage.setItem(KHOA_LUU_CHE_DO, laToi ? "toi" : "sang");
    } catch (loi) {
        // Bo qua neu trinh duyet chan localStorage
    }
};

const docCheDoDaLuu = () => {
    try {
        return localStorage.getItem(KHOA_LUU_CHE_DO);
    } catch (loi) {
        return null;
    }
};

const apDungCheDo = (laToi) => {
    document.body.classList.toggle("toi", laToi);
    nutCheDo.setAttribute("aria-checked", String(laToi));
    nutCheDo.title = laToi ? "Chuyển sang chế độ Sáng" : "Chuyển sang chế độ Tối";
    trangThaiEl.textContent = laToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
};

const chuyenCheDo = () => {
    const cheDoMoi = !document.body.classList.contains("toi");
    apDungCheDo(cheDoMoi);
    luuCheDo(cheDoMoi);
};

const khoiTaoCheDo = () => {
    const daLuu = docCheDoDaLuu();
    if (daLuu === "sang") {
        apDungCheDo(false);
    } else if (daLuu === "toi") {
        apDungCheDo(true);
    } else {
        apDungCheDo(document.body.classList.contains("toi"));
    }
};

nutCheDo.addEventListener("click", chuyenCheDo);
khoiTaoCheDo();
