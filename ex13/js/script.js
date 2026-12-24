const khungDongHo = document.getElementById("dong-ho");
const khungLoiChao = document.getElementById("loi-chao");

function taoTheSo(chuSo) {
    return '<img src="images/0' + chuSo + '.gif" alt="' + chuSo + '">';
}

function taoTheHaiCham() {
    return '<img src="images/haicham.gif" alt=":">';
}

function taoChuoiHaiChuSo(giaTri) {
    const hangChuc = Math.floor(giaTri / 10);
    const hangDonVi = giaTri % 10;
    return taoTheSo(hangChuc) + taoTheSo(hangDonVi);
}

function xacDinhLoiChao(gio) {
    if (gio < 12) {
        return "Chào buổi sáng!";
    }
    if (gio < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    khungDongHo.innerHTML =
        taoChuoiHaiChuSo(gio) +
        taoTheHaiCham() +
        taoChuoiHaiChuSo(phut) +
        taoTheHaiCham() +
        taoChuoiHaiChuSo(giay);

    khungLoiChao.textContent = xacDinhLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
