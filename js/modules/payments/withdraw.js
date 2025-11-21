// Модуль вывода средств
const Withdraw = {
    // Отправка заявки на вывод
    submitWithdraw: function() {
        const requisites = document.getElementById('withdrawRequisites').value.trim();
        const amount = parseFloat(document.getElementById('withdrawAmount').value);
        const bank = document.getElementById('withdrawBank').value.trim();
        
        // Проверка заполнения всех полей
        if (!requisites || !amount || !bank) {
            Notifications.error('Пожалуйста, заполните все данные');
            return;
        }
        
        // Проверка минимальной суммы вывода
        if (amount < APP_CONSTANTS.MIN_WITHDRAW) {
            Notifications.error(`Минимальная сумма вывода - ${APP_CONSTANTS.MIN_WITHDRAW} руб.`);
            return;
        }
        
        // Проверка максимальной суммы вывода
        if (amount > APP_CONSTANTS.MAX_WITHDRAW) {
            Notifications.error(`Максимальная сумма вывода - ${APP_CONSTANTS.MAX_WITHDRAW} руб.`);
            return;
        }
        
        // Проверка баланса
        if (amount > User.gameData.balance) {
            Notifications.error('Недостаточно средств для вывода');
            return;
        }
        
        const userData = Storage.loadRegistrationData();
        
        // Создаем заявку на вывод
        const withdrawRequest = {
            id: Helpers.generateId('withdraw_'),
            userId: userData.userId,
            userName: `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || 'Аноним',
            userBalance: User.gameData.balance,
            amount: amount,
            requisites: requisites,
            bank: bank,
            status: 'new',
            timestamp: Date.now()
        };
        
        // Сохраняем заявку в localStorage
        const withdrawRequests = Storage.loadWithdrawRequests();
        withdrawRequests.push(withdrawRequest);
        Storage.saveWithdrawRequests(withdrawRequests);
        
        // Списание суммы с баланса пользователя
        User.gameData.balance -= amount;
        User.saveData();
        
        Notifications.success('Ваша заявка на вывод отправлена модератору.');
        
        // Возвращаем на главную страницу
        setTimeout(() => {
            Navigation.showMainPage();
        }, 2000);
    }
};