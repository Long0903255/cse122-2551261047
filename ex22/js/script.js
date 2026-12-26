const nutCheDo = document.getElementById("nut-che-do");
const trangThaiEl = document.getElementById("trang-thai");

const apDungCheDo = (laToi) => {
    document.body.classList.toggle("toi", laToi);
    nutCheDo.setAttribute("aria-checked", String(laToi));
    trangThaiEl.textContent = laToi
        ? "Đây là giao diện ở chế độ TỐI (đang bật)."
        : "Đây là giao diện ở chế độ SÁNG (đang bật).";
};

const chuyenCheDo = () => {
    const dangToi = document.body.classList.contains("toi");
    apDungCheDo(!dangToi);
};

nutCheDo.addEventListener("click", chuyenCheDo);
