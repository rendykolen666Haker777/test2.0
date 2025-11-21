// Утилиты для работы с localStorage
const Storage = {
    // Сохранение данных пользователя
    saveUserData: function(userId, data) {
        try {
            data.lastSave = Date.now();
            localStorage.setItem(`user_${userId}`, JSON.stringify(data));
            return true;
        } catch (error) {
            console.error('Error saving user data:', error);
            return false;
        }
    },

    // Загрузка данных пользователя
    loadUserData: function(userId, defaultData) {
        try {
            const saved = localStorage.getItem(`user_${userId}`);
            if (saved) {
                const parsedData = JSON.parse(saved);
                
                if (parsedData && typeof parsedData.balance === 'number') {
                    // Сохраняем существующие структуры, если они отсутствуют
                    const existingAchievements = defaultData.achievements;
                    const existingSettings = defaultData.settings;
                    const existingDailyBonus = defaultData.dailyBonus;
                    const existingCashback = defaultData.cashback;
                    const existingPromoCodes = defaultData.promoCodes;
                    
                    Object.assign(defaultData, parsedData);
                    
                    if (!defaultData.achievements) defaultData.achievements = existingAchievements;
                    if (!defaultData.settings) defaultData.settings = existingSettings;
                    if (!defaultData.dailyBonus) defaultData.dailyBonus = existingDailyBonus;
                    if (!defaultData.cashback) defaultData.cashback = existingCashback;
                    if (!defaultData.promoCodes) defaultData.promoCodes = existingPromoCodes;
                    
                    return defaultData;
                }
            }
            return defaultData;
        } catch (error) {
            console.error('Error loading user data:', error);
            return defaultData;
        }
    },

    // Сохранение данных регистрации
    saveRegistrationData: function(userData) {
        try {
            localStorage.setItem('cosmicCash_userData', JSON.stringify(userData));
            return true;
        } catch (error) {
            console.error('Error saving registration data:', error);
            return false;
        }
    },

    // Загрузка данных регистрации
    loadRegistrationData: function() {
        try {
            const saved = localStorage.getItem('cosmicCash_userData');
            return saved ? JSON.parse(saved) : null;
        } catch (error) {
            console.error('Error loading registration data:', error);
            return null;
        }
    },

    // Сохранение заявок на пополнение
    saveDepositRequests: function(requests) {
        try {
            localStorage.setItem('cosmicCash_depositRequests', JSON.stringify(requests));
            return true;
        } catch (error) {
            console.error('Error saving deposit requests:', error);
            return false;
        }
    },

    // Загрузка заявок на пополнение
    loadDepositRequests: function() {
        try {
            const saved = localStorage.getItem('cosmicCash_depositRequests');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Error loading deposit requests:', error);
            return [];
        }
    },

    // Сохранение заявок на вывод
    saveWithdrawRequests: function(requests) {
        try {
            localStorage.setItem('cosmicCash_withdrawRequests', JSON.stringify(requests));
            return true;
        } catch (error) {
            console.error('Error saving withdraw requests:', error);
            return false;
        }
    },

    // Загрузка заявок на вывод
    loadWithdrawRequests: function() {
        try {
            const saved = localStorage.getItem('cosmicCash_withdrawRequests');
            return saved ? JSON.parse(saved) : [];
        } catch (error) {
            console.error('Error loading withdraw requests:', error);
            return [];
        }
    }
};