const frmClb = document.getElementById('frmClb');
const hoTenInput = document.getElementById('hoTen');
const maSvInput = document.getElementById('maSv');
const lopSelect = document.getElementById('lop');
const ketQuaBox = document.getElementById('ketQua');

const hideResult = () => {
    ketQuaBox.textContent = '';
    ketQuaBox.classList.add('d-none');
};

const validateNotBlank = (input, message) => {
    if (input.value.trim() === '') {
        input.setCustomValidity(message);
    } else {
        input.setCustomValidity('');
    }
};

if (frmClb && ketQuaBox) {
    hoTenInput.addEventListener('input', () => hoTenInput.setCustomValidity(''));
    maSvInput.addEventListener('input', () => maSvInput.setCustomValidity(''));

    frmClb.addEventListener('submit', (e) => {
        e.preventDefault();

        validateNotBlank(hoTenInput, 'Vui lòng nhập họ và tên hợp lệ.');
        validateNotBlank(maSvInput, 'Vui lòng nhập mã sinh viên hợp lệ.');

        if (!frmClb.checkValidity()) {
            frmClb.reportValidity();
            hideResult();
            return;
        }

        const hoTen = hoTenInput.value.trim();
        const maSv = maSvInput.value.trim();
        const lop = lopSelect.value;
        const selectedSkill = frmClb.querySelector('input[name="kn"]:checked');
        const kyNang = selectedSkill ? selectedSkill.value : '';

        ketQuaBox.textContent = `Đăng ký thành công: ${hoTen} (${maSv} - ${lop}) | Kỹ năng: ${kyNang}`;
        ketQuaBox.classList.remove('d-none');

        if (typeof ketQuaBox.scrollIntoView === 'function') {
            ketQuaBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });

    frmClb.addEventListener('reset', () => {
        hoTenInput.setCustomValidity('');
        maSvInput.setCustomValidity('');
        hideResult();
    });
}
