// Модуль пользователя
const User = {
    // Структура данных пользователя
    gameData: {
        balance: APP_CONSTANTS.DEFAULT_BALANCE,
        referrals: [],
        referralEarnings: 0,
        gameHistory: [],
        totalWins: 0,
        totalGames: 0,
        totalWagered: 0,
        biggestWin: 0,
        level: 1,
        experience: 0,
        sessionStats: {
            startTime: Date.now(),
            gamesPlayed: 0,
            amountWon: 0,
            amountLost: 0,
            sessionStart: Date.now()
        },
        achievements: {
            firstWin: { unlocked: false, progress: 0, target: 1 },
            tenWins: { unlocked: false, progress: 0, target: 10 },
            highRoller: { unlocked: false, progress: 0, target: 10000 },
            slotMaster: { unlocked: false, progress: 0, target: 50 },
            diceKing: { unlocked: false, progress: 0, target: 50 },
            jackpotWinner: { unlocked: false, progress: 0, target: 1 },
            blackjackPro: { unlocked: false, progress: 0, target: 25 },
            rouletteMaster: { unlocked: false, progress: 0, target: 25 },
            minesExpert: { unlocked: false, progress: 0, target: 20 }
        },
        dailyBonus: {
            lastClaim: null,
            streak: 0,
            currentAmount: null,
            nextAvailable: null
        },
        cashback: {
            balance: 0.00,
            totalDeposited: 0,
            level: 1
        },
        promoCodes: {
            used: [],
            available: DEFAULT_PROMO_CODES
        },
        settings: {
            sound: true,
            animations: true,
            vibration: false,
            quickBet: 100
        }
    },

    // Генерация ID пользователя
    userId: (Auth.user && Auth.user.id) 
        ? Auth.user.id 
        : 'anon_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now(),

    // Загрузка данных пользователя
    loadData: function() {
        this.gameData = Storage.loadUserData(this.userId, this.gameData);
        this.updateUI();
    },

    // Сохранение данных пользователя
    saveData: function() {
        if (Storage.saveUserData(this.userId, this.gameData)) {
            this.updateUI();
        } else {
            Notifications.error('Ошибка сохранения данных');
        }
    },

    // Обновление интерфейса
    updateUI: function() {
        document.getElementById('balance').textContent = `${this.gameData.balance.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`;
    },

    // Обновление отображения профиля
    updateProfileDisplay: function() {
        const userData = Storage.loadRegistrationData();
        if (userData) {
            document.getElementById('profileUserId').textContent = userData.userId;
            document.getElementById('profileName').textContent = `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || 'Не указано';
            document.getElementById('profileUsername').textContent = userData.username ? `@${userData.username}` : 'Не указан';
            document.getElementById('profileRegistrationDate').textContent = new Date(userData.registrationDate).toLocaleDateString('ru-RU');
            document.getElementById('profileSecretWord').textContent = userData.secretWord || 'Не установлено';
            
            // Обновляем аватар
            const profileAvatar = document.getElementById('profileAvatar');
            const menuAvatar = document.getElementById('menuAvatar');
            
            if (userData.avatar) {
                profileAvatar.innerHTML = `<img src="${userData.avatar}" alt="Аватар"><div class="profile-avatar-edit">Изменить</div>`;
                menuAvatar.innerHTML = `<img src="${userData.avatar}" alt="Аватар">`;
            } else {
                profileAvatar.innerHTML = `<i class="fas fa-user-astronaut"></i><div class="profile-avatar-edit">Изменить</div>`;
                menuAvatar.innerHTML = `<i class="fas fa-user-astronaut"></i>`;
            }
        }
    },

    // Загрузка аватара
    uploadAvatar: function() {
        document.getElementById('avatarUpload').click();
    },

    // Обработка загрузки аватара
    handleAvatarUpload: function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const avatarData = e.target.result;
                
                // Сохраняем аватар в данных пользователя
                const userData = Storage.loadRegistrationData();
                if (userData) {
                    userData.avatar = avatarData;
                    Storage.saveRegistrationData(userData);
                    
                    // Обновляем отображение аватара
                    User.updateProfileDisplay();
                    Notifications.success('Аватар успешно обновлен!');
                }
            };
            reader.readAsDataURL(file);
        }
    }
};