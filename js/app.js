// Главный модуль приложения
const App = {
    // Инициализация приложения
    initialize: function() {
        Animations.createFloatingEmojis();
        User.loadData();
        Roulette.init();
        
        // Проверяем, является ли пользователь администратором
        if (User.gameData.isAdmin) {
            Navigation.isAdminMode = true;
            document.querySelectorAll('.admin-only').forEach(el => {
                el.style.display = 'flex';
            });
        }
        
        // Инициализация всех обработчиков событий
        this.initializeEventHandlers();
        
        // Показать приветственное сообщение
        setTimeout(() => {
            Notifications.success('Добро пожаловать в Cosmic Cash! Покоряйте космос!');
        }, 1000);
    },

    // Инициализация всех обработчиков событий
    initializeEventHandlers: function() {
        // Обработчики для меню
        document.getElementById('menuToggle').addEventListener('click', Navigation.toggleMenu);
        document.getElementById('menuOverlay').addEventListener('click', Navigation.closeMenu);
        
        // Обработчики для кнопок бокового меню
        document.getElementById('profileButton').addEventListener('click', Navigation.showProfilePage);
        document.getElementById('depositButton').addEventListener('click', Navigation.showDepositPage);
        document.getElementById('withdrawButton').addEventListener('click', Navigation.showWithdrawPage);
        document.getElementById('bonusesButton').addEventListener('click', Navigation.showBonusPage);
        document.getElementById('cashbackButton').addEventListener('click', Navigation.showCashbackPage);
        document.getElementById('referralMenuButton').addEventListener('click', function() {
            Notifications.info('Реферальная программа скоро будет доступна!');
            Navigation.closeMenu();
        });
        document.getElementById('supportButton').addEventListener('click', function() {
            Notifications.info('Служба поддержки скоро будет доступна!');
            Navigation.closeMenu();
        });
        
        // Админские кнопки
        document.getElementById('adminDepositRequestsButton').addEventListener('click', Navigation.showAdminDepositRequestsPage);
        document.getElementById('adminWithdrawRequestsButton').addEventListener('click', Navigation.showAdminWithdrawRequestsPage);
        
        // Обработчики для кнопок назад
        document.getElementById('backFromProfileButton').addEventListener('click', Navigation.showMainPage);
        document.getElementById('backFromBonusesButton').addEventListener('click', Navigation.showMainPage);
        document.getElementById('backFromCashbackButton').addEventListener('click', Navigation.showMainPage);
        document.getElementById('backFromDepositButton').addEventListener('click', Navigation.showMainPage);
        document.getElementById('backFromDepositConfirmButton').addEventListener('click', Navigation.showDepositPage);
        document.getElementById('backFromWithdrawButton').addEventListener('click', Navigation.showMainPage);
        document.getElementById('backFromAdminDepositButton').addEventListener('click', Navigation.showMainPage);
        document.getElementById('backFromAdminWithdrawButton').addEventListener('click', Navigation.showMainPage);
        
        // Обработчики для бонусов
        document.getElementById('activatePromoButton').addEventListener('click', Bonus.activatePromoCode);
        document.getElementById('claimBonusButton').addEventListener('click', Bonus.claimDailyBonus);
        document.getElementById('claimCashbackButton').addEventListener('click', Bonus.claimCashback);
        
        // Обработчик для создания промокода
        document.getElementById('createPromoButton').addEventListener('click', Bonus.createPromoCode);
        
        // Обработчик для ввода промокода по нажатию Enter
        document.getElementById('promoCodeInput').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                Bonus.activatePromoCode();
            }
        });
        
        // Обработчик для загрузки аватара
        document.getElementById('profileAvatar').addEventListener('click', User.uploadAvatar);
        document.getElementById('avatarUpload').addEventListener('change', User.handleAvatarUpload);
        
        // Обработчики для депозита
        document.getElementById('proceedToPaymentButton').addEventListener('click', Navigation.showDepositConfirmPage);
        document.getElementById('copyPhoneButton').addEventListener('click', Deposit.copyPhoneNumber);
        document.getElementById('receiptUploadArea').addEventListener('click', function() {
            document.getElementById('receiptUpload').click();
        });
        document.getElementById('receiptUpload').addEventListener('change', Deposit.handleReceiptUpload);
        document.getElementById('submitPaymentButton').addEventListener('click', Deposit.submitPayment);
        
        // Обработчики для вывода
        document.getElementById('submitWithdrawButton').addEventListener('click', Withdraw.submitWithdraw);
        
        // Обработчики для админ-панели
        document.querySelectorAll('.admin-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabType = this.getAttribute('data-tab');
                
                document.querySelectorAll('.admin-tab').forEach(t => {
                    t.classList.remove('active');
                });
                this.classList.add('active');
                
                if (tabType === 'new') {
                    document.getElementById('newRequestsList').style.display = 'flex';
                    document.getElementById('completedRequestsList').style.display = 'none';
                    document.getElementById('newWithdrawRequestsList').style.display = 'flex';
                    document.getElementById('completedWithdrawRequestsList').style.display = 'none';
                } else {
                    document.getElementById('newRequestsList').style.display = 'none';
                    document.getElementById('completedRequestsList').style.display = 'flex';
                    document.getElementById('newWithdrawRequestsList').style.display = 'none';
                    document.getElementById('completedWithdrawRequestsList').style.display = 'flex';
                }
            });
        });
        
        // Назначение обработчиков событий для игр
        document.getElementById('slotButton').addEventListener('click', Slots.play);
        document.getElementById('bonusSlotButton').addEventListener('click', Slots.playBonus);
        document.getElementById('diceButton').addEventListener('click', DiceGame.play);
        document.getElementById('highLowButton').addEventListener('click', DiceGame.startHighLowGame);
        document.getElementById('rollHighLowButton').addEventListener('click', DiceGame.rollHighLowDice);
        document.getElementById('spinRouletteButton').addEventListener('click', Roulette.spin);
        document.getElementById('dealButton').addEventListener('click', Blackjack.start);
        document.getElementById('hitButton').addEventListener('click', Blackjack.hit);
        document.getElementById('standButton').addEventListener('click', Blackjack.stand);
        document.getElementById('doubleButton').addEventListener('click', Blackjack.double);
        
        // Обработчики для выбора ставок
        document.querySelectorAll('.high-low-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                DiceGame.selectHighLowBet(this.getAttribute('data-bet'));
            });
        });
        
        document.querySelectorAll('.roulette-bet').forEach(btn => {
            btn.addEventListener('click', function() {
                Roulette.selectBet(this.getAttribute('data-bet'));
            });
        });
        
        // Обработчики для кнопок изменения ставок
        document.querySelectorAll('.bet-btn[data-bet]').forEach(btn => {
            btn.addEventListener('click', function() {
                Games.changeBet(parseInt(this.getAttribute('data-bet')));
            });
        });
        
        document.querySelectorAll('.bet-btn[data-dice-bet]').forEach(btn => {
            btn.addEventListener('click', function() {
                Games.changeDiceBet(parseInt(this.getAttribute('data-dice-bet')));
            });
        });
        
        document.querySelectorAll('.bet-btn[data-roulette-bet]').forEach(btn => {
            btn.addEventListener('click', function() {
                Games.changeRouletteBet(parseInt(this.getAttribute('data-roulette-bet')));
            });
        });
        
        document.querySelectorAll('.bet-btn[data-blackjack-bet]').forEach(btn => {
            btn.addEventListener('click', function() {
                Games.changeBlackjackBet(parseInt(this.getAttribute('data-blackjack-bet')));
            });
        });
        
        // Добавляем обработчики для игры "Мины"
        document.getElementById('startMinesGame').addEventListener('click', MinesGame.initGame);
        document.getElementById('cashoutMines').addEventListener('click', MinesGame.cashout);
        
        // Обработчики для выбора количества мин
        document.querySelectorAll('.mines-bet-option').forEach(option => {
            option.addEventListener('click', function() {
                MinesGame.selectMinesCount(parseInt(this.getAttribute('data-mines')));
            });
        });
        
        // Обработчики для кнопок изменения ставок в минах
        document.querySelectorAll('.bet-btn[data-mines-bet]').forEach(btn => {
            btn.addEventListener('click', function() {
                MinesGame.changeBet(parseInt(this.getAttribute('data-mines-bet')));
            });
        });
        
        // Навигация по играм
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', function() {
                const game = this.getAttribute('data-game');
                
                document.querySelectorAll('.nav-item').forEach(nav => {
                    nav.classList.remove('active');
                });
                
                this.classList.add('active');
                
                document.querySelectorAll('.game-section').forEach(section => {
                    section.classList.remove('active');
                });
                
                document.getElementById(`${game}Section`).classList.add('active');
            });
        });
    }
};

// Общие функции для игр
const Games = {
    // Изменение ставки
    changeBet: function(amount) {
        const betInput = document.getElementById('betAmount');
        if (amount >= APP_CONSTANTS.MIN_BET && amount <= APP_CONSTANTS.MAX_BET) {
            betInput.value = amount;
            Notifications.info(`Ставка изменена на ${amount} ${APP_CONSTANTS.CURRENCY}`);
        } else {
            Notifications.error('Недопустимая сумма ставки');
        }
    },

    changeDiceBet: function(amount) {
        const betInput = document.getElementById('diceBetAmount');
        if (amount >= APP_CONSTANTS.MIN_BET && amount <= APP_CONSTANTS.MAX_BET) {
            betInput.value = amount;
            Notifications.info(`Ставка изменена на ${amount} ${APP_CONSTANTS.CURRENCY}`);
        } else {
            Notifications.error('Недопустимая сумма ставки');
        }
    },

    changeRouletteBet: function(amount) {
        const betInput = document.getElementById('rouletteBetAmount');
        if (amount >= APP_CONSTANTS.MIN_BET && amount <= APP_CONSTANTS.MAX_BET) {
            betInput.value = amount;
            Notifications.info(`Ставка изменена на ${amount} ${APP_CONSTANTS.CURRENCY}`);
        } else {
            Notifications.error('Недопустимая сумма ставки');
        }
    },

    changeBlackjackBet: function(amount) {
        const betInput = document.getElementById('blackjackBetAmount');
        if (amount >= APP_CONSTANTS.MIN_BET && amount <= APP_CONSTANTS.MAX_BET) {
            betInput.value = amount;
            Notifications.info(`Ставка изменена на ${amount} ${APP_CONSTANTS.CURRENCY}`);
        } else {
            Notifications.error('Недопустимая сумма ставки');
        }
    },

    // Показать результат игры
    showResult: function(game, message, color) {
        const resultElement = document.getElementById(`${game}Result`);
        resultElement.innerHTML = message;
        resultElement.style.background = color + '20';
        resultElement.style.color = color;
        resultElement.style.border = `1px solid ${color}40`;
        resultElement.style.boxShadow = `0 5px 20px ${color}30`;
    }
};

// Модуль бонусов
const Bonus = {
    // Активация промокода
    activatePromoCode: function() {
        const promoCode = document.getElementById('promoCodeInput').value.trim().toUpperCase();
        
        if (!promoCode) {
            Notifications.error('Введите промокод');
            return;
        }
        
        // Проверка на секретный пароль для активации режима администратора
        if (promoCode === APP_CONSTANTS.ADMIN_PASSWORD) {
            Navigation.isAdminMode = true;
            Notifications.success('Режим администратора активирован!');
            document.getElementById('promoCodeInput').value = '';
            
            // Показываем кнопки админа в меню
            document.querySelectorAll('.admin-only').forEach(el => {
                el.style.display = 'flex';
            });
            
            // Сохраняем статус администратора
            User.gameData.isAdmin = true;
            User.saveData();
            return;
        }
        
        if (User.gameData.promoCodes.used.includes(promoCode)) {
            Notifications.error('Этот промокод уже использован');
            return;
        }
        
        if (User.gameData.promoCodes.available[promoCode]) {
            const bonusAmount = User.gameData.promoCodes.available[promoCode];
            User.gameData.balance += bonusAmount;
            User.gameData.promoCodes.used.push(promoCode);
            
            Notifications.success(`Промокод активирован! +${bonusAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`);
            document.getElementById('promoCodeInput').value = '';
            User.updateUI();
            User.saveData();
            
            Animations.animateBalanceWin();
        } else {
            Notifications.error('Неверный промокод');
        }
    },

    // Создание промокода
    createPromoCode: function() {
        const code = document.getElementById('createPromoCodeInput').value.trim().toUpperCase();
        const amount = parseFloat(document.getElementById('createPromoAmountInput').value);
        const quantity = parseInt(document.getElementById('createPromoQuantityInput').value);
        
        if (!code || !amount || !quantity) {
            Notifications.error('Заполните все поля');
            return;
        }
        
        if (amount <= 0 || quantity <= 0) {
            Notifications.error('Сумма и количество должны быть больше 0');
            return;
        }
        
        // Проверка на существующий промокод
        if (User.gameData.promoCodes.available[code]) {
            Notifications.error('Промокод с таким именем уже существует');
            return;
        }
        
        const totalCost = amount * quantity;
        
        // Если пользователь не в режиме администратора, проверяем баланс и списываем средства
        if (!Navigation.isAdminMode) {
            if (User.gameData.balance < totalCost) {
                Notifications.error(`Недостаточно средств. Нужно: ${totalCost.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`);
                return;
            }
            User.gameData.balance -= totalCost;
        }
        
        // Создание промокода
        User.gameData.promoCodes.available[code] = amount;
        
        Notifications.success(`Промокод "${code}" создан! Сумма: ${amount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}, Количество: ${quantity}`);
        
        // Очистка полей
        document.getElementById('createPromoCodeInput').value = '';
        document.getElementById('createPromoAmountInput').value = '';
        document.getElementById('createPromoQuantityInput').value = '';
        
        User.updateUI();
        User.saveData();
    },

    // Обновление отображения ежедневного бонуса
    updateDailyBonusDisplay: function() {
        const now = new Date();
        const today = now.toDateString();
        const lastClaim = User.gameData.dailyBonus.lastClaim ? new Date(User.gameData.dailyBonus.lastClaim).toDateString() : null;
        
        const claimButton = document.getElementById('claimBonusButton');
        const bonusAmountElement = document.getElementById('dailyBonusAmount');
        
        // Если бонус еще не сгенерирован для сегодня или уже был получен, но мы его не сгенерировали
        if (lastClaim !== today || User.gameData.dailyBonus.currentAmount === null) {
            // Генерируем случайную сумму от 1.00 до 5.00
            const min = 1.00;
            const max = 5.00;
            User.gameData.dailyBonus.currentAmount = (Math.random() * (max - min) + min).toFixed(2);
            User.saveData();
        }
        
        bonusAmountElement.textContent = `${User.gameData.dailyBonus.currentAmount} ${APP_CONSTANTS.CURRENCY}`;
        
        // Проверяем, можно ли забрать бонус сегодня
        if (lastClaim === today) {
            claimButton.disabled = true;
            claimButton.textContent = 'Уже получено сегодня';
        } else {
            claimButton.disabled = false;
            claimButton.textContent = 'Забрать бонус';
        }
    },

    // Получение ежедневного бонуса
    claimDailyBonus: function() {
        const now = new Date();
        const today = now.toDateString();
        const lastClaim = User.gameData.dailyBonus.lastClaim ? new Date(User.gameData.dailyBonus.lastClaim).toDateString() : null;
        
        if (lastClaim === today) {
            Notifications.error('Вы уже получали бонус сегодня');
            return;
        }
        
        const bonusAmount = parseFloat(User.gameData.dailyBonus.currentAmount);
        User.gameData.balance += bonusAmount;
        User.gameData.dailyBonus.lastClaim = now.getTime();
        
        // Проверяем, является ли это последовательным днем
        const yesterday = new Date(now);
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayString = yesterday.toDateString();
        
        if (lastClaim === yesterdayString) {
            User.gameData.dailyBonus.streak++;
        } else {
            User.gameData.dailyBonus.streak = 1;
        }
        
        // Сбрасываем текущую сумму бонуса
        User.gameData.dailyBonus.currentAmount = null;
        
        Notifications.success(`Ежедневный бонус получен! +${bonusAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`);
        User.updateUI();
        this.updateDailyBonusDisplay();
        User.saveData();
        
        Animations.animateBalanceWin();
    },

    // Обновление отображения кешбека
    updateCashbackDisplay: function() {
        document.getElementById('cashbackLevel').textContent = User.gameData.cashback.level;
        document.getElementById('cashbackBalance').textContent = `${User.gameData.cashback.balance.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`;
        
        // Обновляем отображение уровней
        const levelItems = document.querySelectorAll('.level-item');
        levelItems.forEach((item, index) => {
            item.classList.remove('current', 'completed');
            
            const levelNumber = index + 1;
            
            if (levelNumber < User.gameData.cashback.level) {
                item.classList.add('completed');
            } else if (levelNumber === User.gameData.cashback.level) {
                item.classList.add('current');
            }
        });
    },

    // Получение кешбека
    claimCashback: function() {
        const now = new Date();
        
        // Проверяем, воскресенье ли сегодня (0 - воскресенье)
        if (now.getDay() !== 0) {
            Notifications.error('Кешбек можно забрать только в воскресенье!');
            return;
        }
        
        if (User.gameData.cashback.balance <= 0) {
            Notifications.error('Нет доступного кешбека для вывода');
            return;
        }
        
        const cashbackAmount = User.gameData.cashback.balance;
        User.gameData.balance += cashbackAmount;
        User.gameData.cashback.balance = 0;
        
        Notifications.success(`Кешбек получен! +${cashbackAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`);
        User.updateUI();
        this.updateCashbackDisplay();
        User.saveData();
        
        Animations.animateBalanceWin();
    }
};

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация Telegram
    Auth.initTelegram();
    
    // Проверяем, зарегистрирован ли пользователь
    if (!Auth.checkUserRegistration()) {
        Auth.showRegistrationModal();
    }
    
    // Обработчик для кнопки подтверждения регистрации
    document.getElementById('confirmRegistrationButton').addEventListener('click', Auth.registerUser);
    
    // Обработчик для ввода секретного слова по нажатию Enter
    document.getElementById('secretWordInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            Auth.registerUser();
        }
    });
});