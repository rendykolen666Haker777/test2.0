// Модуль игры "Мины"
const MinesGame = {
    // Состояние игры
    gameState: {
        active: false,
        grid: [],
        mines: [],
        revealed: [],
        multiplier: 1,
        currentMines: 2,
        baseMultiplier: 0.1,
        bet: 0
    },

    // Изменение ставки в минах
    changeBet: function(amount) {
        const betInput = document.getElementById('minesBetAmount');
        if (amount >= APP_CONSTANTS.MIN_BET && amount <= APP_CONSTANTS.MAX_BET) {
            betInput.value = amount;
            Notifications.info(`Ставка изменена на ${amount} ${APP_CONSTANTS.CURRENCY}`);
        } else {
            Notifications.error('Недопустимая сумма ставки');
        }
    },

    // Выбор количества мин
    selectMinesCount: function(count) {
        this.gameState.currentMines = count;
        
        // Устанавливаем базовый множитель в зависимости от количества мин
        switch(count) {
            case 2: this.gameState.baseMultiplier = 0.1; break;
            case 3: this.gameState.baseMultiplier = 0.15; break;
            case 4: this.gameState.baseMultiplier = 0.2; break;
            case 5: this.gameState.baseMultiplier = 0.25; break;
            case 10: this.gameState.baseMultiplier = 0.5; break;
            case 24: this.gameState.baseMultiplier = 1.0; break;
        }
        
        // Обновляем UI
        document.querySelectorAll('.mines-bet-option').forEach(option => {
            option.classList.remove('selected');
        });
        event.target.classList.add('selected');
        
        // Обновляем потенциальный выигрыш
        this.updatePotential();
    },

    // Обновление потенциального выигрыша
    updatePotential: function() {
        const bet = parseFloat(document.getElementById('minesBetAmount').value) || 0;
        const potentialWin = Math.floor(bet * this.gameState.multiplier);
        document.getElementById('minesPotential').textContent = potentialWin;
    },

    // Инициализация игры в мины
    initGame: function() {
        const bet = parseFloat(document.getElementById('minesBetAmount').value);
        
        if (isNaN(bet) || bet < APP_CONSTANTS.MIN_BET || bet > APP_CONSTANTS.MAX_BET) {
            Games.showResult('mines', '❌ Недопустимая сумма ставки!', 'var(--danger)');
            return;
        }
        
        if (bet > User.gameData.balance) {
            Games.showResult('mines', '❌ Недостаточно средств!', 'var(--danger)');
            return;
        }
        
        // Снимаем ставку
        User.gameData.balance -= bet;
        User.gameData.totalGames++;
        User.gameData.totalWagered += bet;
        User.gameData.sessionStats.gamesPlayed++;
        
        // Инициализируем игру
        this.gameState.active = true;
        this.gameState.bet = bet;
        this.gameState.multiplier = 1;
        this.gameState.revealed = [];
        this.gameState.mines = [];
        this.gameState.grid = Array(25).fill().map((_, i) => i);
        
        // Создаем мины
        while (this.gameState.mines.length < this.gameState.currentMines) {
            const randomIndex = Math.floor(Math.random() * 25);
            if (!this.gameState.mines.includes(randomIndex)) {
                this.gameState.mines.push(randomIndex);
            }
        }
        
        // Создаем игровое поле
        const grid = document.getElementById('minesGrid');
        grid.innerHTML = '';
        
        for (let i = 0; i < 25; i++) {
            const cell = document.createElement('div');
            cell.className = 'mines-cell';
            cell.dataset.index = i;
            // Убираем алмазик из неоткрытых клеток
            cell.innerHTML = '';
            cell.addEventListener('click', () => this.revealCell(i));
            grid.appendChild(cell);
        }
        
        // Обновляем UI
        document.getElementById('startMinesGame').disabled = true;
        document.getElementById('cashoutMines').disabled = false;
        document.getElementById('minesMultiplier').textContent = this.gameState.multiplier.toFixed(2) + 'x';
        document.getElementById('minesRemaining').textContent = 25;
        this.updatePotential();
        
        Games.showResult('mines', 'Выберите безопасную клетку!', 'var(--info)');
        
        // Сохраняем данные
        User.saveData();
    },

    // Открытие клетки в игре "Мины"
    revealCell: function(index) {
        if (!this.gameState.active || this.gameState.revealed.includes(index)) return;
        
        // Добавляем клетку в открытые
        this.gameState.revealed.push(index);
        
        const cell = document.querySelector(`.mines-cell[data-index="${index}"]`);
        
        // Проверяем, есть ли в клетке мина
        if (this.gameState.mines.includes(index)) {
            // Игрок нашел мину - проигрыш
            cell.className = 'mines-cell mine';
            cell.innerHTML = '💣';
            
            this.gameState.active = false;
            document.getElementById('cashoutMines').disabled = true;
            document.getElementById('startMinesGame').disabled = false;
            
            User.gameData.sessionStats.amountLost += this.gameState.bet;
            Games.showResult('mines', '💥 Вы нашли мину! Игра окончена.', 'var(--danger)');
            Notifications.error(`-${this.gameState.bet.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`);
            
            // Показываем все мины
            this.revealAllMines();
        } else {
            // Безопасная клетка - увеличиваем множитель
            cell.className = 'mines-cell revealed';
            cell.innerHTML = '💎';
            
            // Увеличиваем множитель
            this.gameState.multiplier += this.gameState.baseMultiplier;
            
            // Обновляем UI
            document.getElementById('minesMultiplier').textContent = this.gameState.multiplier.toFixed(2) + 'x';
            document.getElementById('minesRemaining').textContent = 25 - this.gameState.revealed.length;
            this.updatePotential();
            
            Games.showResult('mines', `Безопасно! Множитель: ${this.gameState.multiplier.toFixed(2)}x`, 'var(--success)');
            
            // Проверяем, не выиграл ли игрок все безопасные клетки
            if (this.gameState.revealed.length === 25 - this.gameState.mines.length) {
                this.cashout();
            }
        }
        
        // Сохраняем данные
        User.saveData();
    },

    // Показать все мины
    revealAllMines: function() {
        this.gameState.mines.forEach(index => {
            const cell = document.querySelector(`.mines-cell[data-index="${index}"]`);
            if (!this.gameState.revealed.includes(index)) {
                cell.className = 'mines-cell mine';
                cell.innerHTML = '💣';
            }
        });
    },

    // Завершение игры и получение выигрыша
    cashout: function() {
        if (!this.gameState.active) return;
        
        const winAmount = Math.floor(this.gameState.bet * this.gameState.multiplier);
        User.gameData.balance += winAmount;
        User.gameData.totalWins++;
        User.gameData.sessionStats.amountWon += winAmount;
        
        if (winAmount > User.gameData.biggestWin) {
            User.gameData.biggestWin = winAmount;
        }
        
        this.gameState.active = false;
        document.getElementById('cashoutMines').disabled = true;
        document.getElementById('startMinesGame').disabled = false;
        
        // ПОКАЗЫВАЕМ ВСЕ МИНЫ ПРИ ВЫИГРЫШЕ
        this.revealAllMines();
        
        Games.showResult('mines', `🎉 Вы забрали выигрыш: ${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}!`, 'var(--success)');
        Animations.animateBalanceWin();
        Notifications.success(`+${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}!`);
        
        // Сохраняем данные
        User.saveData();
    }
};