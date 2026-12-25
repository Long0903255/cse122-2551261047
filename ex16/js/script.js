const formNhap = document.getElementById("form-nhap");
const oNhap = document.getElementById("o-nhap");
const danhSachEl = document.getElementById("danh-sach");
const chanTrangEl = document.getElementById("chan-trang");

let maTiepTheo = 4;

let danhSachViec = [
    { id: 1, ten: "Đọc chương HTML5 cơ bản", done: true },
    { id: 2, ten: "Làm bài tập CSS Grid", done: false },
    { id: 3, ten: "Quay video OBS nộp bài", done: false }
];

const capNhatBoDem = () => {
    const soChuaXong = danhSachViec.filter((viec) => !viec.done).length;
    chanTrangEl.textContent = `Còn ${soChuaXong} việc chưa hoàn thành`;
};

const doiTrangThai = (id) => {
    danhSachViec = danhSachViec.map((viec) =>
        viec.id === id ? { ...viec, done: !viec.done } : viec
    );
    hienThiDanhSach();
};

const xoaViec = (id) => {
    danhSachViec = danhSachViec.filter((viec) => viec.id !== id);
    hienThiDanhSach();
};

const taoMucViec = (viec) => {
    const li = document.createElement("li");
    if (viec.done) {
        li.classList.add("done");
    }

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";
    oKiem.tabIndex = 0;
    oKiem.setAttribute("role", "checkbox");
    oKiem.setAttribute("aria-checked", String(viec.done));
    oKiem.setAttribute("aria-label", `Đánh dấu hoàn thành: ${viec.ten}`);
    oKiem.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            doiTrangThai(viec.id);
        }
    });

    const tenViec = document.createElement("span");
    tenViec.className = "ten-viec";
    tenViec.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";
    nutXoa.setAttribute("aria-label", `Xoá công việc: ${viec.ten}`);

    nutXoa.addEventListener("click", (event) => {
        event.stopPropagation();
        xoaViec(viec.id);
    });

    li.addEventListener("click", () => {
        doiTrangThai(viec.id);
    });

    li.appendChild(oKiem);
    li.appendChild(tenViec);
    li.appendChild(nutXoa);
    return li;
};

const hienThiDanhSach = () => {
    danhSachEl.innerHTML = "";

    if (danhSachViec.length === 0) {
        const mucTrong = document.createElement("li");
        mucTrong.className = "trong";
        mucTrong.textContent = "Chưa có công việc nào trong danh sách.";
        danhSachEl.appendChild(mucTrong);
    } else {
        const doanGhep = document.createDocumentFragment();
        danhSachViec.forEach((viec) => {
            doanGhep.appendChild(taoMucViec(viec));
        });
        danhSachEl.appendChild(doanGhep);
    }

    capNhatBoDem();
};

formNhap.addEventListener("submit", (event) => {
    event.preventDefault();
    const tenMoi = oNhap.value.trim();

    if (!tenMoi) {
        oNhap.focus();
        return;
    }

    danhSachViec.push({
        id: maTiepTheo++,
        ten: tenMoi,
        done: false
    });

    oNhap.value = "";
    oNhap.focus();
    hienThiDanhSach();
});

hienThiDanhSach();
