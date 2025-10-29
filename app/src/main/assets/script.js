// ====================================================================================
// --- PHẦN 1: KHAI BÁO CÁC BIẾN (DOM ELEMENTS) ---
// ====================================================================================

const findFoodBtn = document.getElementById('find-food-btn');
const foodSuggestionEl = document.getElementById('food-suggestion');
const searchGoogleBtn = document.getElementById('search-google-btn');
const mealTimeInfo = document.getElementById('meal-time-info');

const userNameEl = document.getElementById('user-name');
const userWeightEl = document.getElementById('user-weight');
const userBmiEl = document.getElementById('user-bmi');
const healthStatusBadge = document.getElementById('health-status-info');
const updateInfoBtn = document.getElementById('update-info-btn');

const updateModal = document.getElementById('update-modal');
const updateForm = document.getElementById('update-form');
const cancelUpdateBtn = document.getElementById('cancel-update-btn');
const newHeightInput = document.getElementById('new-height');
const newWeightInput = document.getElementById('new-weight');

// ====================================================================================
// --- PHẦN 2: DANH SÁCH MÓN ĂN THEO TÌNH TRẠNG SỨC KHỎE ---
// ====================================================================================

const foodsByHealthStatus = {
    underweight: [
        "Cơm gà", "Bò kho", "Bánh mì thịt nguội", "Phở bò", "Bún bò Huế",
        "Mì Ý sốt kem", "Bánh xèo", "Cơm sườn", "Lẩu thập cẩm", "Gỏi cuốn"
    ],
    normal: [
        "Cơm chiên Dương Châu", "Bún chả Hà Nội", "Phở gà", "Bánh canh",
        "Hủ tiếu Nam Vang", "Cơm tấm", "Bánh cuốn", "Mì Quảng", "Canh chua", "Gà nướng"
    ],
    overweight: [
        "Salad rau củ", "Gà luộc", "Cá hấp", "Rau xào", "Canh rau",
        "Súp gà", "Gỏi gà", "Cơm gạo lứt", "Ức gà nướng", "Rau củ luộc"
    ],
    obese: [
        "Salad ức gà", "Cá hấp gừng", "Rau luộc", "Canh bí đỏ", "Súp lơ xanh",
        "Cơm gạo lứt", "Canh rau ngót", "Gỏi ngó sen", "Chè đậu đỏ không đường", "Trứng luộc"
    ]
};

// ====================================================================================
// --- PHẦN 3: HÀM TÍNH BMI VÀ XÁC ĐỊNH TÌNH TRẠNG SỨC KHỎE ---
// ====================================================================================

function calculateBMI(height, weight) {
    const heightInMeters = height / 100;
    return (weight / (heightInMeters * heightInMeters)).toFixed(1);
}

function getHealthStatus(bmi) {
    if (bmi < 18.5) return "underweight";
    if (bmi < 25) return "normal";
    if (bmi < 30) return "overweight";
    return "obese";
}

function getHealthStatusInfo(status) {
    const statusMap = {
        underweight: { name: "Thiếu cân", emoji: "⚠️" },
        normal: { name: "Bình thường", emoji: "✅" },
        overweight: { name: "Thừa cân", emoji: "⚠️" },
        obese: { name: "Béo phì", emoji: "🔴" }
    };
    return statusMap[status] || { name: "Không xác định", emoji: "❓" };
}

// ====================================================================================
// --- PHẦN 4: HÀM HIỂN THỊ THÔNG TIN NGƯỜI DÙNG ---
// ====================================================================================

function displayUserInfo(userData) {
    if (!userData) return;
    userNameEl.textContent = userData.name || "Người dùng";
    userWeightEl.textContent = userData.weight || "--";
    userBmiEl.textContent = userData.bmi || "--";

    const info = getHealthStatusInfo(userData.healthStatus);
    healthStatusBadge.innerHTML = `${info.emoji} ${info.name}`;
    healthStatusBadge.className = `health-status-badge health-${userData.healthStatus}`;
}

// ====================================================================================
// --- PHẦN 5: HÀM CẬP NHẬT THÔNG BÁO BỮA ĂN (SÁNG/TRƯA/TỐI) ---
// ====================================================================================

function updateMealTimeInfo() {
    const now = new Date();
    const hour = now.getHours();
    let message = "Không biết ăn gì? Để tôi giúp bạn!";

    if (hour >= 6 && hour < 11) {
        message = "🌅 Bữa sáng ngon miệng!";
    } else if (hour >= 11 && hour < 14) {
        message = "☀️ Bữa trưa đây rồi!";
    } else if (hour >= 17 && hour < 21) {
        message = "🌆 Bữa tối đến rồi!";
    } else {
        message = "🌙 Đói đêm hả? Tìm món nhẹ nhàng thôi!";
    }

    if (mealTimeInfo) {
        mealTimeInfo.textContent = message;
    }
}

// ====================================================================================
// --- PHẦN 6: HÀM CHỌN MÓN ĂN NGẪU NHIÊN ---
// ====================================================================================

function getRandomFood() {
    const healthInfo = localStorage.getItem('healthInfo');
    if (!healthInfo) {
        alert("Không tìm thấy thông tin sức khỏe. Vui lòng nhập lại!");
        window.location.href = 'health-info.html';
        return;
    }

    const userData = JSON.parse(healthInfo);
    const foodList = foodsByHealthStatus[userData.healthStatus] || [];

    if (foodList.length === 0) {
        foodSuggestionEl.textContent = "Không có gợi ý món ăn phù hợp.";
        return;
    }

    const randomFood = foodList[Math.floor(Math.random() * foodList.length)];
    foodSuggestionEl.textContent = randomFood;

    // Hiện nút tìm kiếm Google
    if (searchGoogleBtn) {
        searchGoogleBtn.classList.remove('hidden');
    }
}

// ====================================================================================
// --- PHẦN 7: HÀM TÌM KIẾM MÓN ĂN TRÊN GOOGLE ---
// ====================================================================================

function searchFoodOnGoogle() {
    const foodName = foodSuggestionEl.textContent;
    if (!foodName || foodName === "Bấm nút để tìm món ăn...") {
        alert("Vui lòng tìm món ăn trước!");
        return;
    }
    const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(foodName)}&tbm=isch`;
    window.open(searchUrl, '_blank');
}

// ====================================================================================
// --- PHẦN 8: HÀM MỞ/ĐÓNG POPUP CẬP NHẬT ---
// ====================================================================================

function openUpdateModal() {
    if (updateModal) {
        updateModal.classList.remove('hidden');
    }
}

function closeUpdateModal() {
    if (updateModal) {
        updateModal.classList.add('hidden');
    }
}

// ====================================================================================
// --- PHẦN 9: HÀM XỬ LÝ CẬP NHẬT THÔNG TIN ---
// ====================================================================================

function handleUpdateFormSubmit(e) {
    e.preventDefault();

    const newHeight = parseFloat(newHeightInput.value);
    const newWeight = parseFloat(newWeightInput.value);

    if (!newHeight || !newWeight || newHeight <= 0 || newWeight <= 0) {
        alert("Vui lòng nhập đúng chiều cao và cân nặng!");
        return;
    }

    // Tính BMI mới
    const newBmi = calculateBMI(newHeight, newWeight);
    const newHealthStatus = getHealthStatus(newBmi);

    // Lấy tên người dùng cũ
    const oldData = JSON.parse(localStorage.getItem('healthInfo') || '{}');
    const userName = oldData.name || "Người dùng";

    // Lưu thông tin mới
    const updatedData = {
        name: userName,
        height: newHeight,
        weight: newWeight,
        bmi: newBmi,
        healthStatus: newHealthStatus
    };

    localStorage.setItem('healthInfo', JSON.stringify(updatedData));

    // Cập nhật giao diện
    displayUserInfo(updatedData);
    closeUpdateModal();

    alert("✅ Cập nhật thành công!");
}

// ====================================================================================
// --- PHẦN 10: GẮN SỰ KIỆN KHI TRANG TẢI ---
// ====================================================================================

document.addEventListener("DOMContentLoaded", () => {
    const healthInfo = localStorage.getItem('healthInfo');
    if (!healthInfo) {
        // Chưa có dữ liệu, điều hướng sang trang nhập thông tin
        window.location.href = 'health-info.html';
        return;
    }

    const userData = JSON.parse(healthInfo);
    displayUserInfo(userData);
    updateMealTimeInfo();

    // --- Gắn sự kiện các nút ---
    if (findFoodBtn) {
        findFoodBtn.addEventListener('click', getRandomFood);
    }

    if (searchGoogleBtn) {
        searchGoogleBtn.addEventListener('click', searchFoodOnGoogle);
    }

    if (updateInfoBtn) {
        updateInfoBtn.addEventListener('click', openUpdateModal);
    }

    if (cancelUpdateBtn) {
        cancelUpdateBtn.addEventListener('click', closeUpdateModal);
    }

    if (updateForm) {
        updateForm.addEventListener('submit', handleUpdateFormSubmit);
    }

    if (updateModal) {
        updateModal.addEventListener('click', (e) => {
            if (e.target === updateModal) closeUpdateModal();
        });
    }
});