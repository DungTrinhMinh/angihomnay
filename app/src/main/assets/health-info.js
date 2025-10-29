// --- XỬ LÝ FORM THÔNG TIN SỨC KHỎE ---

// Kiểm tra xem đã có thông tin chưa
window.addEventListener('DOMContentLoaded', () => {
    const healthInfo = localStorage.getItem('healthInfo');
    if (healthInfo) {
        // Đã có thông tin, chuyển về trang chính
        window.location.href = 'index.html';
    }
    
    // Xử lý hiệu ứng chọn radio
    const healthOptions = document.querySelectorAll('.health-option');
    healthOptions.forEach(option => {
        option.addEventListener('click', () => {
            healthOptions.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            option.querySelector('input[type="radio"]').checked = true;
        });
    });
});

// Xử lý submit form
const healthForm = document.getElementById('health-form');
const errorMessage = document.getElementById('error-message');

healthForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const userName = document.getElementById('user-name').value.trim();
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const healthStatus = document.querySelector('input[name="health-status"]:checked').value;
    
    // Validation
    if (weight < 30 || weight > 200) {
        showError('Cân nặng phải từ 30-200 kg');
        return;
    }
    
    if (height < 100 || height > 250) {
        showError('Chiều cao phải từ 100-250 cm');
        return;
    }
    
    // Tính BMI
    const bmi = calculateBMI(weight, height);
    
    // Lưu thông tin
    const healthData = {
        name: userName,
        weight: weight,
        height: height,
        bmi: bmi,
        healthStatus: healthStatus,
        createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('healthInfo', JSON.stringify(healthData));
    
    // Chuyển đến trang chính
    window.location.href = 'index.html';
});

// Hàm tính BMI
function calculateBMI(weight, height) {
    const heightInMeters = height / 100;
    const bmi = weight / (heightInMeters * heightInMeters);
    return Math.round(bmi * 10) / 10;
}

// Hàm hiển thị lỗi
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 5000);
}
