// Модуль админ-панели для заявок
const AdminRequests = {
    // Загрузка заявок на пополнение
    loadDepositRequests: function() {
        const depositRequests = Storage.loadDepositRequests();
        
        const newRequests = depositRequests.filter(req => req.status === 'new');
        const completedRequests = depositRequests.filter(req => req.status === 'completed');
        
        // Обновляем списки
        this.updateDepositRequestsList('newRequestsList', newRequests);
        this.updateDepositRequestsList('completedRequestsList', completedRequests);
        
        // Показываем/скрываем сообщения о пустых списках
        document.getElementById('emptyNewRequests').style.display = newRequests.length === 0 ? 'block' : 'none';
        document.getElementById('emptyCompletedRequests').style.display = completedRequests.length === 0 ? 'block' : 'none';
    },

    // Обновление списка заявок на пополнение
    updateDepositRequestsList: function(listId, requests) {
        const list = document.getElementById(listId);
        list.innerHTML = '';
        
        requests.forEach(request => {
            const requestElement = document.createElement('div');
            requestElement.className = 'request-item';
            
            requestElement.innerHTML = `
                <div class="request-header">
                    <div class="request-user">${request.userName}</div>
                    <div class="request-amount">${request.amount} руб.</div>
                </div>
                <div class="request-details">
                    <div>ID: ${request.userId}</div>
                    <div>Баланс: ${request.userBalance.toFixed(2)} ${APP_CONSTANTS.CURRENCY}</div>
                </div>
                <div class="request-actions">
                    <button class="approve-btn" onclick="AdminRequests.viewReceipt('${request.id}')">
                        <i class="fas fa-eye"></i> Просмотреть чек
                    </button>
                    ${request.status === 'new' ? `
                    <button class="approve-btn" onclick="AdminRequests.approveDeposit('${request.id}')" style="margin-left: 10px;">
                        <i class="fas fa-check"></i> Принять
                    </button>
                    ` : ''}
                </div>
            `;
            
            list.appendChild(requestElement);
        });
    },

    // Загрузка заявок на вывод
    loadWithdrawRequests: function() {
        const withdrawRequests = Storage.loadWithdrawRequests();
        
        const newRequests = withdrawRequests.filter(req => req.status === 'new');
        const completedRequests = withdrawRequests.filter(req => req.status === 'completed');
        
        // Обновляем списки
        this.updateWithdrawRequestsList('newWithdrawRequestsList', newRequests);
        this.updateWithdrawRequestsList('completedWithdrawRequestsList', completedRequests);
        
        // Показываем/скрываем сообщения о пустых списках
        document.getElementById('emptyNewWithdrawRequests').style.display = newRequests.length === 0 ? 'block' : 'none';
        document.getElementById('emptyCompletedWithdrawRequests').style.display = completedRequests.length === 0 ? 'block' : 'none';
    },

    // Обновление списка заявок на вывод
    updateWithdrawRequestsList: function(listId, requests) {
        const list = document.getElementById(listId);
        list.innerHTML = '';
        
        requests.forEach(request => {
            const requestElement = document.createElement('div');
            requestElement.className = 'request-item';
            
            requestElement.innerHTML = `
                <div class="request-header">
                    <div class="request-user">${request.userName}</div>
                    <div class="request-amount">${request.amount} руб.</div>
                </div>
                <div class="request-details">
                    <div>ID: ${request.userId}</div>
                    <div>Баланс: ${request.userBalance.toFixed(2)} ${APP_CONSTANTS.CURRENCY}</div>
                    <div>Реквизиты: ${request.requisites}</div>
                    <div>Банк: ${request.bank}</div>
                </div>
                <div class="request-actions">
                    ${request.status === 'new' ? `
                    <button class="approve-btn" onclick="AdminRequests.approveWithdraw('${request.id}')">
                        <i class="fas fa-check"></i> Выполнить
                    </button>
                    ` : ''}
                </div>
            `;
            
            list.appendChild(requestElement);
        });
    },

    // Просмотр чека
    viewReceipt: function(requestId) {
        const depositRequests = Storage.loadDepositRequests();
        const request = depositRequests.find(req => req.id === requestId);
        
        if (request && request.receipt) {
            // Создаем модальное окно для просмотра чека
            const modal = document.createElement('div');
            modal.style.position = 'fixed';
            modal.style.top = '0';
            modal.style.left = '0';
            modal.style.width = '100%';
            modal.style.height = '100%';
            modal.style.backgroundColor = 'rgba(0,0,0,0.8)';
            modal.style.display = 'flex';
            modal.style.alignItems = 'center';
            modal.style.justifyContent = 'center';
            modal.style.zIndex = '1000';
            
            modal.innerHTML = `
                <div style="background: var(--card-bg); padding: 20px; border-radius: 15px; max-width: 90%; max-height: 90%; overflow: auto;">
                    <div style="text-align: right; margin-bottom: 10px;">
                        <button onclick="this.parentElement.parentElement.parentElement.remove()" style="background: none; border: none; color: var(--text); font-size: 1.5rem; cursor: pointer;">×</button>
                    </div>
                    ${request.receipt.startsWith('data:image/') ? 
                        `<img src="${request.receipt}" style="max-width: 100%; max-height: 70vh;">` : 
                        `<div style="text-align: center; padding: 40px;">
                            <i class="fas fa-file-pdf" style="font-size: 4rem; color: var(--accent-1);"></i>
                            <div style="margin-top: 15px;">PDF файл чека</div>
                        </div>`
                    }
                </div>
            `;
            
            document.body.appendChild(modal);
            
            // Закрытие по клику вне области
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.remove();
                }
            });
        }
    },

    // Одобрение депозита
    approveDeposit: function(requestId) {
        const depositRequests = Storage.loadDepositRequests();
        const requestIndex = depositRequests.findIndex(req => req.id === requestId);
        
        if (requestIndex !== -1) {
            const request = depositRequests[requestIndex];
            
            // Находим пользователя и пополняем его баланс
            const userData = Storage.loadRegistrationData();
            if (userData && userData.userId === request.userId) {
                const userGameDataKey = `user_${request.userId}`;
                const userGameData = JSON.parse(localStorage.getItem(userGameDataKey));
                
                if (userGameData) {
                    // Конвертируем рубли в CC (курс 1:1)
                    userGameData.balance += request.amount;
                    localStorage.setItem(userGameDataKey, JSON.stringify(userGameData));
                }
            }
            
            // Обновляем статус заявки
            depositRequests[requestIndex].status = 'completed';
            Storage.saveDepositRequests(depositRequests);
            
            Notifications.success(`Заявка на ${request.amount} руб. одобрена!`);
            
            // Обновляем список заявок
            this.loadDepositRequests();
        }
    },

    // Одобрение вывода
    approveWithdraw: function(requestId) {
        const withdrawRequests = Storage.loadWithdrawRequests();
        const requestIndex = withdrawRequests.findIndex(req => req.id === requestId);
        
        if (requestIndex !== -1) {
            const request = withdrawRequests[requestIndex];
            
            // Обновляем статус заявки
            withdrawRequests[requestIndex].status = 'completed';
            Storage.saveWithdrawRequests(withdrawRequests);
            
            Notifications.success(`Заявка на вывод ${request.amount} руб. выполнена!`);
            
            // Обновляем список заявок
            this.loadWithdrawRequests();
        }
    }
};