const hienPhepTinh = document.getElementById("phep-tinh");
const hienKetQua = document.getElementById("ket-qua");
const luoiPhim = document.getElementById("luoi-phim");

let bieuThuc = "";
let daTinhXong = false;

const TOAN_TU = ["+", "−", "×", "÷"];

function dinhDangHienThi(chuoi) {
    return chuoi
        .replace(/\+/g, " + ")
        .replace(/−/g, " − ")
        .replace(/×/g, " × ")
        .replace(/÷/g, " ÷ ")
        .replace(/\s+/g, " ")
        .trim();
}

function tachToken(chuoi) {
    const chuanHoa = chuoi
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-")
        .replace(/\s+/g, "");

    const tokens = [];
    let i = 0;

    while (i < chuanHoa.length) {
        const kyTu = chuanHoa[i];

        if ((kyTu >= "0" && kyTu <= "9") || kyTu === ".") {
            let so = "";
            let coDauCham = false;
            while (i < chuanHoa.length && ((chuanHoa[i] >= "0" && chuanHoa[i] <= "9") || chuanHoa[i] === ".")) {
                if (chuanHoa[i] === ".") {
                    if (coDauCham) {
                        throw new Error("So thap phan khong hop le");
                    }
                    coDauCham = true;
                }
                so += chuanHoa[i];
                i++;
            }
            if (so === ".") {
                throw new Error("So khong hop le");
            }
            tokens.push({ loai: "so", giaTri: parseFloat(so) });
            continue;
        }

        if ("+-*/%()".includes(kyTu)) {
            tokens.push({ loai: "kyhieu", giaTri: kyTu });
            i++;
            continue;
        }

        throw new Error("Ky tu khong hop le");
    }

    return tokens;
}

function tinhBieuThucAnToan(chuoi) {
    const tokens = tachToken(chuoi);
    if (tokens.length === 0) {
        return 0;
    }

    let viTri = 0;

    function xem() {
        return tokens[viTri] || null;
    }

    function lay() {
        return tokens[viTri++] || null;
    }

    function docCongTru() {
        let ketQua = docNhanChia();
        while (xem() && xem().loai === "kyhieu" && (xem().giaTri === "+" || xem().giaTri === "-")) {
            const phep = lay().giaTri;
            const vePhai = docNhanChia();
            ketQua = phep === "+" ? ketQua + vePhai : ketQua - vePhai;
        }
        return ketQua;
    }

    function docNhanChia() {
        let ketQua = docDonTu();
        while (xem() && xem().loai === "kyhieu" && (xem().giaTri === "*" || xem().giaTri === "/" || xem().giaTri === "%")) {
            const phep = lay().giaTri;
            if (phep === "%") {
                const tiep = xem();
                if (!tiep || (tiep.loai === "kyhieu" && (tiep.giaTri === ")" || "+-*/%".includes(tiep.giaTri)))) {
                    ketQua = ketQua / 100;
                } else {
                    const vePhai = docDonTu();
                    if (vePhai === 0) {
                        throw new Error("Chia cho 0");
                    }
                    ketQua = ketQua % vePhai;
                }
                continue;
            }
            const vePhai = docDonTu();
            if (phep === "*") {
                ketQua = ketQua * vePhai;
            } else {
                if (vePhai === 0) {
                    throw new Error("Chia cho 0");
                }
                ketQua = ketQua / vePhai;
            }
        }
        return ketQua;
    }

    function docDonTu() {
        const hienTai = xem();
        if (!hienTai) {
            throw new Error("Thieu toan hang");
        }

        if (hienTai.loai === "kyhieu" && (hienTai.giaTri === "+" || hienTai.giaTri === "-")) {
            lay();
            const giaTri = docDonTu();
            return hienTai.giaTri === "-" ? -giaTri : giaTri;
        }

        if (hienTai.loai === "kyhieu" && hienTai.giaTri === "(") {
            lay();
            const giaTri = docCongTru();
            if (!xem() || xem().loai !== "kyhieu" || xem().giaTri !== ")") {
                throw new Error("Thieu dau dong ngoac");
            }
            lay();
            return giaTri;
        }

        if (hienTai.loai === "so") {
            lay();
            return hienTai.giaTri;
        }

        throw new Error("Cu phap khong hop le");
    }

    const ketQua = docCongTru();
    if (viTri < tokens.length) {
        throw new Error("Du ky tu");
    }
    if (!Number.isFinite(ketQua)) {
        throw new Error("Ket qua khong hop le");
    }

    return Number(ketQua.toFixed(10));
}

function capNhatManHinh(ketQuaHienThi) {
    hienPhepTinh.textContent = dinhDangHienThi(bieuThuc);
    if (ketQuaHienThi !== undefined) {
        hienKetQua.textContent = ketQuaHienThi;
    } else {
        hienKetQua.textContent = bieuThuc ? dinhDangHienThi(bieuThuc) : "0";
    }
}

function chenGiaTri(giaTri) {
    if (daTinhXong) {
        if (TOAN_TU.includes(giaTri) || giaTri === "%") {
            daTinhXong = false;
        } else {
            bieuThuc = "";
            daTinhXong = false;
        }
    }

    const kyTuCuoi = bieuThuc.slice(-1);

    if (giaTri === ".") {
        const phanSoCuoi = bieuThuc.split(/[+−×÷%()]/).pop();
        if (phanSoCuoi.includes(".")) {
            return;
        }
        if (phanSoCuoi === "") {
            bieuThuc += "0.";
            capNhatManHinh();
            return;
        }
    }

    if (TOAN_TU.includes(giaTri)) {
        if (bieuThuc === "" && giaTri !== "−") {
            return;
        }
        if (TOAN_TU.includes(kyTuCuoi)) {
            bieuThuc = bieuThuc.slice(0, -1) + giaTri;
            capNhatManHinh();
            return;
        }
    }

    bieuThuc += giaTri;
    capNhatManHinh();
}

function chenNgoac() {
    if (daTinhXong) {
        bieuThuc = "";
        daTinhXong = false;
    }

    const soMo = (bieuThuc.match(/\(/g) || []).length;
    const soDong = (bieuThuc.match(/\)/g) || []).length;
    const kyTuCuoi = bieuThuc.slice(-1);

    if (soMo > soDong && kyTuCuoi !== "" && !TOAN_TU.includes(kyTuCuoi) && kyTuCuoi !== "(") {
        bieuThuc += ")";
    } else if (kyTuCuoi !== "" && (/\d/.test(kyTuCuoi) || kyTuCuoi === ")" || kyTuCuoi === "%")) {
        bieuThuc += "×(";
    } else {
        bieuThuc += "(";
    }

    capNhatManHinh();
}

function xoaManHinh() {
    bieuThuc = "";
    daTinhXong = false;
    capNhatManHinh("0");
}

function thucHienTinh() {
    if (!bieuThuc) {
        return;
    }

    try {
        const ketQua = tinhBieuThucAnToan(bieuThuc);
        hienPhepTinh.textContent = dinhDangHienThi(bieuThuc);
        hienKetQua.textContent = String(ketQua);
        bieuThuc = String(ketQua);
        daTinhXong = true;
    } catch (loi) {
        hienPhepTinh.textContent = dinhDangHienThi(bieuThuc);
        hienKetQua.textContent = "Lỗi";
        bieuThuc = "";
        daTinhXong = true;
    }
}

luoiPhim.addEventListener("click", function (event) {
    const nut = event.target.closest("button");
    if (!nut) {
        return;
    }

    const hanhDong = nut.dataset.hanhDong;
    const giaTri = nut.dataset.giaTri;

    if (hanhDong === "xoa") {
        xoaManHinh();
    } else if (hanhDong === "ngoac") {
        chenNgoac();
    } else if (hanhDong === "tinh") {
        thucHienTinh();
    } else if (giaTri) {
        chenGiaTri(giaTri);
    }
});

document.addEventListener("keydown", function (event) {
    const phim = event.key;
    if ((phim >= "0" && phim <= "9") || phim === "." || phim === "%") {
        chenGiaTri(phim);
    } else if (phim === "+") {
        chenGiaTri("+");
    } else if (phim === "-") {
        chenGiaTri("−");
    } else if (phim === "*") {
        chenGiaTri("×");
    } else if (phim === "/") {
        event.preventDefault();
        chenGiaTri("÷");
    } else if (phim === "(" || phim === ")") {
        chenGiaTri(phim);
    } else if (phim === "Enter" || phim === "=") {
        event.preventDefault();
        thucHienTinh();
    } else if (phim === "Escape" || phim.toLowerCase() === "c") {
        xoaManHinh();
    } else if (phim === "Backspace" && !daTinhXong) {
        bieuThuc = bieuThuc.slice(0, -1);
        capNhatManHinh();
    }
});
