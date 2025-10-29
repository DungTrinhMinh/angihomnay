// ====================================================================================
// --- PHẦN 1: KHAI BÁO CÁC BIẾN (DOM ELEMENTS) ---
// ====================================================================================

// --- Các phần tử chính của ứng dụng ---
const findFoodBtn = document.getElementById('find-food-btn');
const foodSuggestionEl = document.getElementById('food-suggestion');
const searchGoogleBtn = document.getElementById('search-google-btn');
const mealTimeInfo = document.getElementById('meal-time-info');

// --- Các phần tử hiển thị thông tin người dùng ---
const userNameEl = document.getElementById('user-name');
const userWeightEl = document.getElementById('user-weight');
const userBmiEl = document.getElementById('user-bmi');
const healthStatusBadge = document.getElementById('health-status-info');
const updateInfoBtn = document.getElementById('update-info-btn'); // Nút "Cập nhật" màu đỏ

// --- Các phần tử của Popup Cập Nhật ---
const updateModal = document.getElementById('update-modal');
const updateForm = document.getElementById('update-form');
const cancelUpdateBtn = document.getElementById('cancel-update-btn');
const newHeightInput = document.getElementById('new-height');
const newWeightInput = document.getElementById('new-weight');

// ====================================================================================
// --- PHẦN 2: CƠ SỞ DỮ LIỆU (DATA) ---
// ====================================================================================

const foodByMealTimeAndHealth = {
    breakfast: {
        sick: ["Cháo lòng", "Cháo gà", "Súp gà", "Bánh mì không nhân", "Cháo trắng", "Bún sườn nhạt"],
        recovering: ["Phở bò", "Bún bò Huế nhạt", "Cơm gà", "Bánh cuốn", "Hủ tiếu", "Mì Quảng"],
        normal: ["Phở bò", "Bánh mì thịt nướng", "Bún bò Huế", "Bánh cuốn", "Xôi xéo", "Hủ tiếu", "Bún riêu", "Bánh bao", "Cơm tấm sườn", "Mì Quảng"],
        diet: ["Yến mạch trái cây", "Salad trứng", "Sữa chua Hy Lạp", "Bánh mì nguyên cám", "Smoothie xanh", "Trứng luộc + rau", "Cháo yến mạch"],
        athlete: ["Phở bò", "Cơm tấm sườn", "Bánh mì thịt", "Trứng ốp la + cơm", "Xôi thịt", "Bún bò Huế", "Mì Quảng thịt"]
    },
    lunch: {
        sick: ["Cháo cá", "Súp rau", "Cơm canh nhạt", "Bún chả nhạt", "Cháo tôm", "Cơm gà không da"],
        recovering: ["Cơm gà xối mỡ", "Bún chả", "Phở bò", "Cơm canh chua", "Hủ tiếu", "Mì Quảng"],
        normal: ["Cơm tấm sườn bì chả", "Bún chả Hà Nội", "Phở bò tái chín", "Cơm gà xối mỡ", "Bún bò Huế", "Hủ tiếu Nam Vang", "Mì Quảng", "Cơm sườn nướng", "Bún thịt nướng", "Bánh xèo"],
        diet: ["Cơm gạo lứt + rau", "Salad gà nướng", "Bún cá", "Canh chua cá", "Gỏi ngó sen tôm", "Cơm rau củ luộc", "Súp đậu hũ"],
        athlete: ["Cơm tấm sườn bì chả", "Bún chả nhiều thịt", "Cơm gà xối mỡ", "Phở bò tái chín", "Cơm sườn nướng + trứng", "Bún bò Huế", "Cơm rang hải sản"]
    },
    dinner: {
        sick: ["Cháo trắng", "Súp rau củ", "Cơm canh rau", "Bún tôm nhạt", "Cháo gà nấm", "Cháo cá hồi"],
        recovering: ["Gỏi cuốn", "Bún đậu", "Phở cuốn", "Cơm chiên nhạt", "Bánh xèo", "Bún riêu cua"],
        normal: ["Lẩu thái chua cay", "Lẩu hải sản", "Gỏi cuốn", "Nem lụi", "Bún đậu mắm tôm", "Bánh xèo", "Cơm chiên hải sản", "Phở cuốn", "Bánh tráng trộn", "Chả cá Lã Vọng"],
        diet: ["Lẩu rau", "Gỏi cuốn", "Salad tổng hợp", "Bún chả ít dầu", "Cá hấp rau củ", "Canh rau củ", "Gà nướng + salad"],
        athlete: ["Lẩu hải sản", "Bò nướng Lạc Cảnh", "Bún thịt nướng", "Cơm chiên hải sản", "Nem lụi", "Chả cá Lã Vọng", "Cơm tấm sườn nướng"]
    }
};

// ====================================================================================
// --- PHẦN 3: ĐỊNH NGHĨA CÁC HÀM TIỆN ÍCH (HELPER FUNCTIONS) ---
// ====================================================================================

function getCurrentMealTime() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) return 'breakfast';
    if (hour >= 11 && hour < 17) return 'lunch';
    return 'dinner';
}

function getMealTimeName(mealTime) {
    const names = { breakfast: 'buổi sáng', lunch: 'buổi trưa', dinner: 'buổi tối' };
    return names[mealTime] || 'hôm nay';
}

function getMealTimeEmoji(mealTime) {
    const emojis = { breakfast: '🌅', lunch: '☀️', dinner: '🌙' };
    return emojis[mealTime] || '🍽️';
}

function getHealthStatusInfo(status) {
    const statusInfo = {
        sick: { name: 'Đang bị bệnh', emoji: '🤒', advice: 'Nên ăn món nhẹ, dễ tiêu' },
        recovering: { name: 'Đang hồi phục', emoji: '😌', advice: 'Cần bồi bổ sức khỏe' },
        normal: { name: 'Bình thường', emoji: '😊', advice: 'Ăn gì cũng được' },
        diet: { name: 'Đang ăn kiêng', emoji: '🥗', advice: 'Chọn món ít calo, nhiều rau' },
        athlete: { name: 'Tập luyện thể thao', emoji: '💪', advice: 'Cần nhiều protein' }
    };
    return statusInfo[status] || statusInfo.normal;
}

// ====================================================================================
// --- PHẦN 4: CÁC HÀM CHÍNH XỬ LÝ LOGIC ---
// ====================================================================================

/**
 * Hàm hiển thị tất cả thông tin người dùng lên giao diện
 * @param {object} userData - Đối tượng thông tin người dùng từ localStorage
 */
function displayUserInfo(userData) {
    if (!userData) return;

    userNameEl.textContent = userData.name;
    userWeightEl.textContent = userData.weight;
    userBmiEl.textContent = userData.bmi;

    const healthStatusInfo = getHealthStatusInfo(userData.healthStatus);
    healthStatusBadge.innerHTML = `${healthStatusInfo.emoji} ${healthStatusInfo.name}`;
    healthStatusBadge.className = `health-status-badge health-${userData.healthStatus}`;
}

/**
 * Hàm cập nhật thông tin buổi trong ngày
 */
function updateMealTimeInfo() {
    const mealTime = getCurrentMealTime();
    const mealTimeName = getMealTimeName(mealTime);
    const emoji = getMealTimeEmoji(mealTime);
    const hour = new Date().getHours();

    mealTimeInfo.innerHTML = `${emoji} Hiện tại là <strong>${mealTimeName}</strong> (${hour}:00). Hãy tìm món ăn phù hợp!`;
}

/**
 * Hàm chọn món ăn ngẫu nhiên và hiển thị lên giao diện
 */
function getRandomFood() {
    const healthInfo = JSON.parse(localStorage.getItem('healthInfo'));
    if (!healthInfo) return; // Nếu không có thông tin thì không làm gì

    const healthStatus = healthInfo.healthStatus || 'normal';
    const mealTime = getCurrentMealTime();

    const foodListForHealthAndTime = foodByMealTimeAndHealth[mealTime][healthStatus];
    const randomIndex = Math.floor(Math.random() * foodListForHealthAndTime.length);
    const randomFood = foodListForHealthAndTime[randomIndex];

    const mealTimeName = getMealTimeName(mealTime);
    const emoji = getMealTimeEmoji(mealTime);
    const healthStatusInfo = getHealthStatusInfo(healthStatus);

    foodSuggestionEl.innerHTML = `
        <div style="font-size: 16px; color: #666; margin-bottom: 8px;">
            ${emoji} ${mealTimeName} | ${healthStatusInfo.emoji} ${healthStatusInfo.name}
        </div>
        <div style="font-size: 24px; font-weight: 700; color: #c51162; margin-bottom: 8px;">
            ${randomFood}
        </div>
        <div style="font-size: 13px; color: #888; font-style: italic;">
            ${healthStatusInfo.advice}
        </div>
    `;

    searchGoogleBtn.classList.remove('hidden');
    searchGoogleBtn.dataset.currentFood = randomFood;
}

/**
 * Hàm mở Google Images để tìm hình ảnh món ăn
 */
function searchFoodOnGoogle() {
    const currentFood = searchGoogleBtn.dataset.currentFood;
    if (!currentFood) return;

    const googleImagesUrl = `https://www.google.com/search?q=${encodeURIComponent(currentFood)}&tbm=isch`;
    window.open(googleImagesUrl, '_blank');
}

/**
 * Hàm mở Popup cập nhật
 */
function openUpdateModal() {
    const healthInfo = JSON.parse(localStorage.getItem('healthInfo'));
    if (healthInfo) {
        // Điền sẵn thông tin cũ vào form
        newHeightInput.value = healthInfo.height;
        newWeightInput.value = healthInfo.weight;
    }
    updateModal.classList.remove('hidden');
}

/**
 * Hàm đóng Popup cập nhật
 */
function closeUpdateModal() {
    updateModal.classList.add('hidden');
}

/**
 * Hàm xử lý khi người dùng gửi form cập nhật
 */
function handleUpdateFormSubmit(event) {
    event.preventDefault(); // Ngăn trang tải lại

    const newHeight = parseFloat(newHeightInput.value);
    const newWeight = parseFloat(newWeightInput.value);

    if (isNaN(newHeight) || isNaN(newWeight) || newHeight <= 0 || newWeight <= 0) {
        alert('Vui lòng nhập chiều cao và cân nặng hợp lệ.');
        return;
    }

    const oldInfo = JSON.parse(localStorage.getItem('healthInfo'));
    if (!oldInfo) {
        alert('Lỗi: Không tìm thấy thông tin cũ.');
        return;
    }

    // Tính lại BMI
    const heightInMeters = newHeight / 100;
    const newBmi = (newWeight / (heightInMeters * heightInMeters)).toFixed(1);

    // Cập nhật lại đối tượng thông tin, giữ nguyên các thông tin khác
    const updatedInfo = {
        ...oldInfo, // Giữ lại name, healthStatus
        height: newHeight,
        weight: newWeight,
        bmi: newBmi
    };

    // Lưu thông tin mới vào localStorage
    localStorage.setItem('healthInfo', JSON.stringify(updatedInfo));

    // Cập nhật giao diện ngay lập tức
    displayUserInfo(updatedInfo);

    // Đóng popup và thông báo
    closeUpdateModal();
    alert('Cập nhật thông tin thành công!');
}


// ====================================================================================
// --- PHẦN 5: GẮN CÁC BỘ LẮNG NGHE SỰ KIỆN (EVENT LISTENERS) ---
// ====================================================================================

// --- Sự kiện chính khi trang được tải ---
window.addEventListener('DOMContentLoaded', () => {
    // 1. Kiểm tra xem đã có thông tin sức khỏe chưa
    const healthInfo = localStorage.getItem('healthInfo');
    if (!healthInfo) {
        window.location.href = 'health-info.html'; // Nếu chưa có, chuyển đến trang nhập liệu
        return;
    }

    // 2. Nếu có, hiển thị tất cả thông tin lên giao diện
    const userData = JSON.parse(healthInfo);
    displayUserInfo(userData);
    updateMealTimeInfo();
});


// --- Gắn sự kiện cho các nút bấm ---

// Nút "Tìm Món Ăn Ngay!"
if (findFoodBtn) {
    findFoodBtn.addEventListener('click', getRandomFood);
}

// Nút "Tìm hình ảnh món này"
if (searchGoogleBtn) {
    searchGoogleBtn.addEventListener('click', searchFoodOnGoogle);
}

// Nút "Cập nhật" màu đỏ
if (updateInfoBtn) {
    updateInfoBtn.addEventListener('click', openUpdateModal);
}


// --- Gắn sự kiện cho Popup ---

// Nút "Hủy" trong popup
if (cancelUpdateBtn) {
    cancelUpdateBtn.addEventListener('click', closeUpdateModal);
}

// Khi nhấn vào nền mờ bên ngoài popup
if (updateModal) {
    updateModal.addEventListener('click', (event) => {
        if (event.target === updateModal) {
            closeUpdateModal();
        }
    });
}

// Khi gửi form cập nhật
if (updateForm) {
    updateForm.addEventListener('submit', handleUpdateFormSubmit);
}
