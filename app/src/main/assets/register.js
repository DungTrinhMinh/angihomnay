// --- ĐĂNG KÝ ---

// Kiểm tra xem người dùng đã đăng nhập chưa
window.addEventListener('DOMContentLoaded', () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        // Nếu đã đăng nhập, chuyển về trang chính
        window.location.href = 'index.html';
    }
});

// Lấy các phần tử
const registerForm = document.getElementById('register-form');
const errorMessage = document.getElementById('error-message');
const successMessage = document.getElementById('success-message');
const loginBtn = document.getElementById('login-btn');

// Xử lý đăng ký
registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const fullname = document.getElementById('fullname').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;
    
    // Kiểm tra mật khẩu khớp
    if (password !== confirmPassword) {
        showError('Mật khẩu xác nhận không khớp!');
        return;
    }
    
    // Kiểm tra độ dài tên đăng nhập
    if (username.length < 3) {
        showError('Tên đăng nhập phải có ít nhất 3 ký tự!');
        return;
    }
    
    // Kiểm tra độ dài mật khẩu
    if (password.length < 6) {
        showError('Mật khẩu phải có ít nhất 6 ký tự!');
        return;
    }
    
    // Lấy danh sách người dùng từ LocalStorage
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Kiểm tra xem tên đăng nhập đã tồn tại chưa
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
        showError('Tên đăng nhập đã tồn tại! Vui lòng chọn tên khác.');
        return;
    }
    
    // Tạo người dùng mới
    const newUser = {
        username: username,
        fullname: fullname,
        password: password,
        createdAt: new Date().toISOString()
    };
    
    // Thêm vào danh sách và lưu
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    // Hiển thị thông báo thành công
    errorMessage.classList.add('hidden');
    showSuccess('Đăng ký thành công! Chuyển đến trang đăng nhập...');
    
    // Chuyển sang trang đăng nhập sau 2 giây
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 2000);
});

// Chuyển sang trang đăng nhập
loginBtn.addEventListener('click', () => {
    window.location.href = 'login.html';
});

// Hàm hiển thị lỗi
function showError(message) {
    successMessage.classList.add('hidden');
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    
    // Tự động ẩn sau 5 giây
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 5000);
}

// Hàm hiển thị thành công
function showSuccess(message) {
    errorMessage.classList.add('hidden');
    successMessage.textContent = message;
    successMessage.classList.remove('hidden');
}
