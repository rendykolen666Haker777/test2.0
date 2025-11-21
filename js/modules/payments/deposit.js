// Модуль депозитов
const Deposit = {
    // Текущий чек
    currentReceipt: null,

    // Копирование номера телефона
    copyPhoneNumber: function() {
        const phoneNumber = '79330865004';
        Helpers.copyToClipboard(phoneNumber).then(() => {
            Notifications.success('Номер телефона скопирован в буфер обмена!');
        }).catch(err => {
            console.error('Ошибка копирования: ', err);
            Notifications.error('Не удалось скопировать номер');
        });
    },

    // Обработка загрузки чека
    handleReceiptUpload: function(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                Deposit.currentReceipt = e.target.result;
                
                // Показываем превью
                const preview = document.getElementById('receiptPreview');
                if (file.type.startsWith('image/')) {
                    preview.innerHTML = `<img src="${Deposit.currentReceipt}" alt="Превью чека">`;
                } else {
                    preview.innerHTML = `<i class="fas fa-file-pdf" style="font-size: 3rem; color: var(--accent-1);"></i><br>PDF файл загружен`;
                }
                
                // Активируем кнопку отправки
                document.getElementById('submitPaymentButton').disabled = false;
            };
            reader.readAsDataURL(file);
        }
    },

    // Отправка платежа
    submitPayment: function() {
        if (!this.currentReceipt) {
            Notifications.error('Пожалуйста, прикрепите чек об оплате');
            return;
        }
        
        const amount = document.getElementById('depositAmount').value;
        const userData = Storage.loadRegistrationData();
        
        // Создаем заявку на пополнение
        const depositRequest = {
            id: Helpers.generateId('deposit_'),
            userId: userData.userId,
            userName: `${userData.firstName || ''} ${userData.lastName || ''}`.trim() || 'Аноним',
            userBalance: User.gameData.balance,
            amount: parseFloat(amount),
            phone: '79330865004',
            bank: 'Озон банк',
            status: 'new',
            timestamp: Date.now(),
            receipt: this.currentReceipt
        };
        
        // Сохраняем заявку в localStorage
        const depositRequests = Storage.loadDepositRequests();
        depositRequests.push(depositRequest);
        Storage.saveDepositRequests(depositRequests);
        
        Notifications.success('Ваша заявка на оплату отправлена модератору.');
        
        // Возвращаем на главную страницу
        setTimeout(() => {
            Navigation.showMainPage();
        }, 2000);
    }
};