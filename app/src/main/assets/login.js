// --- ĐĂNG NHẬP ---

// Kiểm tra xem người dùng đã đăng nhập chưa
window.addEventListener('DOMContentLoaded', () => {
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        // Nếu đã đăng nhập, chuyển về trang chính
        window.location.href = 'index.html';
    }
});

// Lấy các phần tử
const loginForm = document.getElementById('login-form');
const errorMessage = document.getElementById('error-message');
const registerBtn = document.getElementById('register-btn');

// Xử lý đăng nhập
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    // Lấy danh sách người dùng từ LocalStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    
    // Tìm người dùng với tên đăng nhập và mật khẩu khớp
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // Đăng nhập thành công
        errorMessage.classList.add('hidden');
        
        // Lưu thông tin người dùng hiện tại
        localStorage.setItem('currentUser', JSON.stringify({
            username: user.username,
            fullname: user.fullname,
            loginTime: new Date().toISOString()
        }));
        
        // Chuyển về trang chính
        window.location.href = 'index.html';
    } else {
        // Đăng nhập thất bại
        showError('Tên đăng nhập hoặc mật khẩu không đúng!');
    }
});

// Chuyển sang trang đăng ký
registerBtn.addEventListener('click', () => {
    window.location.href = 'register.html';
});

// Hàm hiển thị lỗi
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
    
    // Tự động ẩn sau 5 giây
    setTimeout(() => {
        errorMessage.classList.add('hidden');
    }, 5000);
}
