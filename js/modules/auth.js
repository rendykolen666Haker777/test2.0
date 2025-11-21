// Модуль аутентификации
const Auth = {
    tg: null,
    user: null,
    isUserRegistered: false,

    // Инициализация Telegram Web App
    initTelegram: function() {
        try {
            this.tg = window.Telegram.WebApp;
            this.tg.expand();
            this.tg.enableClosingConfirmation();
            this.tg.setHeaderColor('#0a0e17');
            this.tg.setBackgroundColor('#0a0e17');
            
            // Получаем данные пользователя
            if (this.tg.initDataUnsafe && this.tg.initDataUnsafe.user) {
                this.user = this.tg.initDataUnsafe.user;
                console.log("User data:", this.user);
            }
        } catch (error) {
            this.tg = null;
            console.log('Telegram Web App not available');
        }
    },

    // Отображение данных пользователя в модальном окне
    displayUserData: function() {
        if (this.user) {
            // Показываем информацию Telegram пользователя
            document.getElementById('telegramUserInfo').style.display = 'block';
            document.getElementById('manualRegistration').style.display = 'none';
            
            document.getElementById('userIdDisplay').textContent = this.user.id || 'Не указан';
            document.getElementById('userNameDisplay').textContent = 
                `${this.user.first_name || ''} ${this.user.last_name || ''}`.trim() || 'Не указано';
            document.getElementById('userUsernameDisplay').textContent = 
                this.user.username ? `@${this.user.username}` : 'Не указан';
            document.getElementById('userLanguageDisplay').textContent = 
                this.user.language_code || 'Не указан';
        } else {
            // Показываем форму для ручного ввода
            document.getElementById('telegramUserInfo').style.display = 'none';
            document.getElementById('manualRegistration').style.display = 'block';
            
            document.getElementById('userIdDisplay').textContent = 'Не доступно';
            document.getElementById('userNameDisplay').textContent = 'Не доступно';
            document.getElementById('userUsernameDisplay').textContent = 'Не доступно';
            document.getElementById('userLanguageDisplay').textContent = 'Не доступно';
        }
    },

    // Проверка регистрации пользователя
    checkUserRegistration: function() {
        const savedUserData = Storage.loadRegistrationData();
        if (savedUserData) {
            if (savedUserData.userId === (this.user ? this.user.id : 'anonymous')) {
                this.isUserRegistered = true;
                this.hideRegistrationModal();
                App.initialize();
                return true;
            }
        }
        return false;
    },

    // Скрытие модального окна регистрации
    hideRegistrationModal: function() {
        document.getElementById('registrationModal').style.display = 'none';
        document.getElementById('mainPage').style.display = 'block';
    },

    // Показать модальное окно регистрации
    showRegistrationModal: function() {
        document.getElementById('registrationModal').style.display = 'flex';
        document.getElementById('mainPage').style.display = 'none';
        this.displayUserData();
    },

    // Регистрация пользователя
    registerUser: function() {
        const secretWord = document.getElementById('secretWordInput').value.trim();
        
        if (!secretWord) {
            Notifications.error('Пожалуйста, придумайте секретное слово');
            return;
        }
        
        let userData;
        
        if (this.user) {
            // Пользователь из Telegram
            userData = {
                userId: this.user.id,
                username: this.user.username,
                firstName: this.user.first_name,
                lastName: this.user.last_name,
                registrationDate: new Date().toISOString(),
                isConfirmed: true,
                secretWord: secretWord,
                avatar: null
            };
        } else {
            // Пользователь без Telegram
            const manualFirstName = document.getElementById('manualFirstName').value.trim();
            const manualLastName = document.getElementById('manualLastName').value.trim();
            const manualUsername = document.getElementById('manualUsername').value.trim();
            
            if (!manualFirstName) {
                Notifications.error('Пожалуйста, введите ваше имя');
                return;
            }
            
            userData = {
                userId: 'manual_' + Date.now(),
                username: manualUsername || 'user',
                firstName: manualFirstName,
                lastName: manualLastName,
                registrationDate: new Date().toISOString(),
                isConfirmed: true,
                secretWord: secretWord,
                avatar: null
            };
        }
        
        Storage.saveRegistrationData(userData);
        this.isUserRegistered = true;
        
        Notifications.success('Регистрация успешно завершена! Добро пожаловать в Cosmic Cash!');
        this.hideRegistrationModal();
        App.initialize();
    }
};