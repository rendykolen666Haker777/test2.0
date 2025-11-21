// Модуль навигации
const Navigation = {
    // Переменная для отслеживания режима администратора
    isAdminMode: false,

    // Управление боковым меню
    toggleMenu: function() {
        const sideMenu = document.getElementById('sideMenu');
        const menuOverlay = document.getElementById('menuOverlay');
        sideMenu.classList.toggle('open');
        menuOverlay.classList.toggle('active');
    },

    closeMenu: function() {
        const sideMenu = document.getElementById('sideMenu');
        const menuOverlay = document.getElementById('menuOverlay');
        sideMenu.classList.remove('open');
        menuOverlay.classList.remove('active');
    },

    // Функции переключения страниц
    showMainPage: function() {
        document.getElementById('mainPage').style.display = 'block';
        document.getElementById('profilePage').classList.remove('active');
        document.getElementById('bonusPage').classList.remove('active');
        document.getElementById('cashbackPage').classList.remove('active');
        document.getElementById('depositPage').classList.remove('active');
        document.getElementById('depositConfirmPage').classList.remove('active');
        document.getElementById('withdrawPage').classList.remove('active');
        document.getElementById('adminDepositRequestsPage').classList.remove('active');
        document.getElementById('adminWithdrawRequestsPage').classList.remove('active');
    },

    showProfilePage: function() {
        document.getElementById('mainPage').style.display = 'none';
        document.getElementById('profilePage').classList.add('active');
        document.getElementById('bonusPage').classList.remove('active');
        document.getElementById('cashbackPage').classList.remove('active');
        document.getElementById('depositPage').classList.remove('active');
        document.getElementById('depositConfirmPage').classList.remove('active');
        document.getElementById('withdrawPage').classList.remove('active');
        document.getElementById('adminDepositRequestsPage').classList.remove('active');
        document.getElementById('adminWithdrawRequestsPage').classList.remove('active');
        User.updateProfileDisplay();
        this.closeMenu();
    },

    showBonusPage: function() {
        document.getElementById('mainPage').style.display = 'none';
        document.getElementById('profilePage').classList.remove('active');
        document.getElementById('bonusPage').classList.add('active');
        document.getElementById('cashbackPage').classList.remove('active');
        document.getElementById('depositPage').classList.remove('active');
        document.getElementById('depositConfirmPage').classList.remove('active');
        document.getElementById('withdrawPage').classList.remove('active');
        document.getElementById('adminDepositRequestsPage').classList.remove('active');
        document.getElementById('adminWithdrawRequestsPage').classList.remove('active');
        Bonus.updateDailyBonusDisplay();
        this.closeMenu();
    },

    showCashbackPage: function() {
        document.getElementById('mainPage').style.display = 'none';
        document.getElementById('profilePage').classList.remove('active');
        document.getElementById('bonusPage').classList.remove('active');
        document.getElementById('cashbackPage').classList.add('active');
        document.getElementById('depositPage').classList.remove('active');
        document.getElementById('depositConfirmPage').classList.remove('active');
        document.getElementById('withdrawPage').classList.remove('active');
        document.getElementById('adminDepositRequestsPage').classList.remove('active');
        document.getElementById('adminWithdrawRequestsPage').classList.remove('active');
        Bonus.updateCashbackDisplay();
        this.closeMenu();
    },

    showDepositPage: function() {
        document.getElementById('mainPage').style.display = 'none';
        document.getElementById('profilePage').classList.remove('active');
        document.getElementById('bonusPage').classList.remove('active');
        document.getElementById('cashbackPage').classList.remove('active');
        document.getElementById('depositPage').classList.add('active');
        document.getElementById('depositConfirmPage').classList.remove('active');
        document.getElementById('withdrawPage').classList.remove('active');
        document.getElementById('adminDepositRequestsPage').classList.remove('active');
        document.getElementById('adminWithdrawRequestsPage').classList.remove('active');
        this.closeMenu();
    },

    showDepositConfirmPage: function() {
        const amount = document.getElementById('depositAmount').value;
        if (!amount || amount < APP_CONSTANTS.MIN_DEPOSIT || amount > APP_CONSTANTS.MAX_DEPOSIT) {
            Notifications.error(`Введите корректную сумму от ${APP_CONSTANTS.MIN_DEPOSIT} до ${APP_CONSTANTS.MAX_DEPOSIT} руб.`);
            return;
        }
        
        document.getElementById('confirmDepositAmount').textContent = amount + ' руб.';
        document.getElementById('mainPage').style.display = 'none';
        document.getElementById('profilePage').classList.remove('active');
        document.getElementById('bonusPage').classList.remove('active');
        document.getElementById('cashbackPage').classList.remove('active');
        document.getElementById('depositPage').classList.remove('active');
        document.getElementById('depositConfirmPage').classList.add('active');
        document.getElementById('withdrawPage').classList.remove('active');
        document.getElementById('adminDepositRequestsPage').classList.remove('active');
        document.getElementById('adminWithdrawRequestsPage').classList.remove('active');
        
        // Сброс загруженного чека
        document.getElementById('receiptPreview').innerHTML = '';
        document.getElementById('submitPaymentButton').disabled = true;
    },

    showWithdrawPage: function() {
        document.getElementById('mainPage').style.display = 'none';
        document.getElementById('profilePage').classList.remove('active');
        document.getElementById('bonusPage').classList.remove('active');
        document.getElementById('cashbackPage').classList.remove('active');
        document.getElementById('depositPage').classList.remove('active');
        document.getElementById('depositConfirmPage').classList.remove('active');
        document.getElementById('withdrawPage').classList.add('active');
        document.getElementById('adminDepositRequestsPage').classList.remove('active');
        document.getElementById('adminWithdrawRequestsPage').classList.remove('active');
        this.closeMenu();
    },

    showAdminDepositRequestsPage: function() {
        document.getElementById('mainPage').style.display = 'none';
        document.getElementById('profilePage').classList.remove('active');
        document.getElementById('bonusPage').classList.remove('active');
        document.getElementById('cashbackPage').classList.remove('active');
        document.getElementById('depositPage').classList.remove('active');
        document.getElementById('depositConfirmPage').classList.remove('active');
        document.getElementById('withdrawPage').classList.remove('active');
        document.getElementById('adminDepositRequestsPage').classList.add('active');
        document.getElementById('adminWithdrawRequestsPage').classList.remove('active');
        AdminRequests.loadDepositRequests();
        this.closeMenu();
    },

    showAdminWithdrawRequestsPage: function() {
        document.getElementById('mainPage').style.display = 'none';
        document.getElementById('profilePage').classList.remove('active');
        document.getElementById('bonusPage').classList.remove('active');
        document.getElementById('cashbackPage').classList.remove('active');
        document.getElementById('depositPage').classList.remove('active');
        document.getElementById('depositConfirmPage').classList.remove('active');
        document.getElementById('withdrawPage').classList.remove('active');
        document.getElementById('adminDepositRequestsPage').classList.remove('active');
        document.getElementById('adminWithdrawRequestsPage').classList.add('active');
        AdminRequests.loadWithdrawRequests();
        this.closeMenu();
    }
};