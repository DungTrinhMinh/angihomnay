// --- KIỂM TRA THÔNG TIN SỨC KHỎE ---
window.addEventListener('DOMContentLoaded', () => {
    const healthInfo = localStorage.getItem('healthInfo');
    
    if (!healthInfo) {
        window.location.href = 'health-info.html';
        return;
    }
    
    const userData = JSON.parse(healthInfo);
    displayUserInfo(userData);
    updateMealTimeInfo();
    
    // GẮN SỰ KIỆN CẬP NHẬT THÔNG TIN  
    const updateInfoBtn = document.getElementById('update-info-btn');
    if (updateInfoBtn) {
        updateInfoBtn.addEventListener('click', () => {
            if (confirm('Bạn muốn cập nhật lại thông tin sức khỏe?\n\nThông tin hiện tại sẽ bị xóa và bạn sẽ nhập lại từ đầu.')) {
                localStorage.removeItem('healthInfo');
                window.location.href = 'health-info.html';
            }
        });
    }
});

// Hàm hiển thị thông tin người dùng
function displayUserInfo(userData) {
    document.getElementById('user-name').textContent = userData.name;
    document.getElementById('user-weight').textContent = userData.weight;
    document.getElementById('user-bmi').textContent = userData.bmi;
    
    const healthStatusBadge = document.getElementById('health-status-info');
    const healthStatusInfo = getHealthStatusInfo(userData.healthStatus);
    
    healthStatusBadge.innerHTML = `${healthStatusInfo.emoji} ${healthStatusInfo.name}`;
    healthStatusBadge.className = `health-status-badge health-${userData.healthStatus}`;
}

// Hàm cập nhật thông tin buổi trong ngày
function updateMealTimeInfo() {
    const mealTime = getCurrentMealTime();
    const mealTimeName = getMealTimeName(mealTime);
    const emoji = getMealTimeEmoji(mealTime);
    const hour = new Date().getHours();
    
    const mealTimeInfo = document.getElementById('meal-time-info');
    mealTimeInfo.innerHTML = `${emoji} Hiện tại là <strong>${mealTimeName}</strong> (${hour}:00). Hãy tìm món ăn phù hợp!`;
}

// --- DANH SÁCH MÓN ĂN THEO BUỔI VÀ SỨC KHỎE ---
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

// Thông tin chi tiết món ăn (thành phần)
const foodIngredients = {
    "Cháo lòng": "Gạo, lòng heo, hành, gừng - Dễ tiêu, ít dầu mỡ, phù hợp người bệnh",
    "Cháo gà": "Gạo, gà ta, gừng - Bổ dưỡng, dễ tiêu hóa",
    "Súp gà": "Gà, rau củ - Giàu dinh dưỡng, ít cay",
    "Lẩu thái chua cay": "Hải sản, ớt, sả - CỰC KỲ CAY, nhiều dầu mỡ, KHÔNG phù hợp người bệnh!",
    "Bánh mì thịt nướng": "Bánh mì, thịt nướng, rau - Nhiều chất béo, khó tiêu",
    "Cơm tấm sườn bì chả": "Cơm, sườn nướng, bì heo, chả - Nhiều protein và calo",
    "Phở bò": "Bánh phở, thịt bò, nước dùng - Nhẹ nhàng, dễ tiêu",
    "Salad gà nướng": "Rau xanh, gà nướng, sốt - Ít calo, nhiều vitamin"
};

// Danh sách món KHÔNG phù hợp cho từng tình trạng
const unsuitableFoods = {
    sick: ["Lẩu thái chua cay", "Lẩu hải sản", "Bún đậu mắm tôm", "Bánh mì thịt nướng", "Cơm tấm sườn bì chả", "Cơm chiên hải sản", "Nem lụi", "Bánh xèo"],
    diet: ["Cơm tấm sườn bì chả", "Lẩu thái chua cay", "Bún đậu mắm tôm", "Cơm chiên hải sản", "Xôi thịt", "Bánh xèo"],
    recovering: ["Lẩu thái chua cay", "Bún đậu mắm tôm"],
    normal: [],
    athlete: []
};

// --- HÀM TIỆN ÍCH ---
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

// HÀM KIỂM TRA MÓN ĂN CÓ PHÙ HỢP KHÔNG
function isFoodSuitable(food, healthStatus) {
    const unsuitable = unsuitableFoods[healthStatus] || [];
    return !unsuitable.includes(food);
}

// HÀM GỢI Ý MÓN ĂN PHÙ HỢP THAY THẾ
function getSuitableAlternative(healthStatus, mealTime) {
    const foodList = foodByMealTimeAndHealth[mealTime][healthStatus];
    const randomIndex = Math.floor(Math.random() * foodList.length);
    return foodList[randomIndex];
}

// --- HÀM CHÍNH: TÌM MÓN ĂN ---
function getRandomFood() {
    const healthInfo = JSON.parse(localStorage.getItem('healthInfo'));
    const healthStatus = healthInfo ? healthInfo.healthStatus : 'normal';
    const mealTime = getCurrentMealTime();
    
    // Random một món bất kỳ từ tất cả các món
    const allFoods = [
        ...foodByMealTimeAndHealth[mealTime].sick,
        ...foodByMealTimeAndHealth[mealTime].recovering,
        ...foodByMealTimeAndHealth[mealTime].normal,
        ...foodByMealTimeAndHealth[mealTime].diet,
        ...foodByMealTimeAndHealth[mealTime].athlete
    ];
    
    // Loại bỏ trùng lặp
    const uniqueFoods = [...new Set(allFoods)];
    const randomIndex = Math.floor(Math.random() * uniqueFoods.length);
    const selectedFood = uniqueFoods[randomIndex];
    
    const mealTimeName = getMealTimeName(mealTime);
    const emoji = getMealTimeEmoji(mealTime);
    const healthStatusInfo = getHealthStatusInfo(healthStatus);
    
    // KIỂM TRA MÓN ĂN CÓ PHÙ HỢP KHÔNG
    const suitable = isFoodSuitable(selectedFood, healthStatus);
    
    let displayHTML = '';
    
    if (!suitable) {
        // MÓN KHÔNG PHÙ HỢP - GỢI Ý MÓN KHÁC
        const alternativeFood = getSuitableAlternative(healthStatus, mealTime);
        const originalIngredients = foodIngredients[selectedFood] || "Món ăn này không phù hợp với tình trạng hiện tại";
        const alternativeIngredients = foodIngredients[alternativeFood] || "Món phù hợp cho sức khỏe của bạn";
        
        displayHTML = `
            <div style="background: #fff3e0; padding: 15px; border-radius: 10px; border-left: 4px solid #ff9800; margin-bottom: 15px;">
                <div style="font-size: 15px; color: #e65100; font-weight: 600; margin-bottom: 8px;">
                    ⚠️ CẢNH BÁO: Món không phù hợp!
                </div>
                <div style="font-size: 14px; color: #666;">
                    Món <strong style="color: #d32f2f;">"${selectedFood}"</strong> không tốt cho tình trạng ${healthStatusInfo.emoji} <strong>${healthStatusInfo.name}</strong>
                </div>
                <div style="font-size: 12px; color: #888; margin-top: 5px; font-style: italic;">
                    ${originalIngredients}
                </div>
            </div>
            
            <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; border-left: 4px solid #4caf50;">
                <div style="font-size: 15px; color: #2e7d32; font-weight: 600; margin-bottom: 8px;">
                    ✅ GỢI Ý PHÙ HỢP
                </div>
                <div style="font-size: 16px; color: #666; margin-bottom: 8px;">
                    ${emoji} ${mealTimeName} | ${healthStatusInfo.emoji} ${healthStatusInfo.name}
                </div>
                <div style="font-size: 24px; font-weight: 700; color: #4caf50; margin-bottom: 8px;">
                    ${alternativeFood}
                </div>
                <div style="font-size: 13px; color: #666; margin-bottom: 8px;">
                    <strong>Thành phần:</strong> ${alternativeIngredients}
                </div>
                <div style="font-size: 13px; color: #888; font-style: italic;">
                    ${healthStatusInfo.advice}
                </div>
            </div>
        `;
        
        // Lưu món thay thế để tìm trên Google
        document.getElementById('search-google-btn').dataset.currentFood = alternativeFood;
    } else {
        // MÓN PHÙ HỢP
        const ingredients = foodIngredients[selectedFood] || "Món ăn phù hợp với tình trạng của bạn";
        
        displayHTML = `
            <div style="font-size: 16px; color: #666; margin-bottom: 8px;">
                ${emoji} ${mealTimeName} | ${healthStatusInfo.emoji} ${healthStatusInfo.name}
            </div>
            <div style="font-size: 24px; font-weight: 700; color: #c51162; margin-bottom: 8px;">
                ${selectedFood}
            </div>
            <div style="font-size: 13px; color: #666; margin-bottom: 8px;">
                <strong>Thành phần:</strong> ${ingredients}
            </div>
            <div style="font-size: 13px; color: #888; font-style: italic;">
                ${healthStatusInfo.advice}
            </div>
        `;
        
        document.getElementById('search-google-btn').dataset.currentFood = selectedFood;
    }
    
    document.getElementById('food-suggestion').innerHTML = displayHTML;
    document.getElementById('search-google-btn').classList.remove('hidden');
}

// --- TÌM HÌNH ẢNH TRÊN GOOGLE ---
function searchFoodOnGoogle() {
    const currentFood = document.getElementById('search-google-btn').dataset.currentFood;
    if (!currentFood) return;
    
    const googleImagesUrl = `https://www.google.com/search?q=${encodeURIComponent(currentFood)}&tbm=isch`;
    window.open(googleImagesUrl, '_blank');
}

// --- GẮN SỰ KIỆN ---
document.getElementById('find-food-btn').addEventListener('click', getRandomFood);
document.getElementById('search-google-btn').addEventListener('click', searchFoodOnGoogle);
