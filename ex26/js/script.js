const frmClb = document.getElementById('frmClb');
const hoTenInput = document.getElementById('hoTen');
const maSvInput = document.getElementById('maSv');
const lopSelect = document.getElementById('lop');
const ketQuaBox = document.getElementById('ketQua');

const hideResult = () => {
    ketQuaBox.textContent = '';
    ketQuaBox.classList.add('d-none');
};

if (frmClb) {
    frmClb.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!frmClb.checkValidity()) {
            frmClb.reportValidity();
            hideResult();
            return;
        }
    });
}
