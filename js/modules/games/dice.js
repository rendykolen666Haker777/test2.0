// Модуль игры в кости
const DiceGame = {
    // Игра в обычные кости
    play: function() {
        const bet = parseFloat(document.getElementById('diceBetAmount').value);
        
        if (isNaN(bet) || bet < APP_CONSTANTS.MIN_BET || bet > APP_CONSTANTS.MAX_BET) {
            Games.showResult('dice', '❌ Недопустимая сумма ставки!', 'var(--danger)');
            return;
        }
        
        if (bet > User.gameData.balance) {
            Games.showResult('dice', '❌ Недостаточно средств!', 'var(--danger)');
            return;
        }

        User.gameData.balance -= bet;
        User.gameData.totalGames++;
        User.gameData.totalWagered += bet;
        User.gameData.sessionStats.gamesPlayed++;

        // Показываем кости
        const diceContainer = document.getElementById('diceContainer');
        diceContainer.style.display = 'flex';

        const playerDice = document.getElementById('playerDice');
        const casinoDice = document.getElementById('casinoDice');

        // Добавляем класс анимации
        playerDice.classList.add('rolling');
        casinoDice.classList.add('rolling');

        // Анимация броска
        let rollCount = 0;
        const rollInterval = setInterval(() => {
            playerDice.textContent = Math.floor(Math.random() * 6) + 1;
            casinoDice.textContent = Math.floor(Math.random() * 6) + 1;
            
            rollCount++;
            
            if (rollCount > 25) {
                clearInterval(rollInterval);
                
                // Финальный результат
                const playerResult = Math.floor(Math.random() * 6) + 1;
                const casinoResult = Math.floor(Math.random() * 6) + 1;
                
                playerDice.textContent = playerResult;
                casinoDice.textContent = casinoResult;
                
                // Убираем анимацию
                setTimeout(() => {
                    playerDice.classList.remove('rolling');
                    casinoDice.classList.remove('rolling');
                    this.processResult(bet, playerResult, casinoResult);
                }, 300);
            }
        }, 80);
    },

    // Обработка результата костей
    processResult: function(bet, playerResult, casinoResult) {
        if (playerResult > casinoResult) {
            const winAmount = bet * 2;
            User.gameData.balance += winAmount;
            User.gameData.totalWins++;
            User.gameData.sessionStats.amountWon += winAmount;
            
            if (winAmount > User.gameData.biggestWin) {
                User.gameData.biggestWin = winAmount;
            }
            
            Games.showResult('dice', `🎉 Вы выиграли! Ваш кубик: ${playerResult}, Казино: ${casinoResult}. Выигрыш: ${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`, 'var(--success)');
            Animations.animateBalanceWin();
            Notifications.success(`+${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}! Победа в костях!`);
        } else if (playerResult < casinoResult) {
            User.gameData.sessionStats.amountLost += bet;
            Games.showResult('dice', `😢 Вы проиграли. Ваш кубик: ${playerResult}, Казино: ${casinoResult}`, 'var(--danger)');
        } else {
            User.gameData.balance += bet;
            Games.showResult('dice', `🤝 Ничья! Оба кубика: ${playerResult}. Ставка возвращена.`, 'var(--warning)');
        }

        User.saveData();
    },

    // Игра Высоко-Низко
    currentHighLowBet: null,

    // Начало игры Высоко-Низко
    startHighLowGame: function() {
        document.getElementById('diceContainer').style.display = 'none';
        document.getElementById('highLowGame').style.display = 'block';
        Games.showResult('dice', 'Выберите ставку и бросьте кость!', 'var(--info)');
        
        // Сбрасываем выбранную ставку
        this.currentHighLowBet = null;
        document.querySelectorAll('.high-low-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
    },

    // Выбор ставки в Высоко-Низко
    selectHighLowBet: function(betType) {
        this.currentHighLowBet = betType;
        document.querySelectorAll('.high-low-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        event.target.classList.add('selected');
    },

    // Бросок кости в Высоко-Низко
    rollHighLowDice: function() {
        if (!this.currentHighLowBet) {
            Games.showResult('dice', '❌ Сначала выберите ставку!', 'var(--danger)');
            return;
        }

        const bet = parseFloat(document.getElementById('diceBetAmount').value);
        
        if (bet > User.gameData.balance) {
            Games.showResult('dice', '❌ Недостаточно средств!', 'var(--danger)');
            return;
        }

        User.gameData.balance -= bet;
        User.gameData.totalGames++;
        User.gameData.totalWagered += bet;
        User.gameData.sessionStats.gamesPlayed++;

        const dice = document.getElementById('highLowDice');
        
        // Анимация броска
        let rollCount = 0;
        const rollInterval = setInterval(() => {
            dice.textContent = Math.floor(Math.random() * 6) + 1;
            dice.style.transform = `rotate(${rollCount * 50}deg)`;
            rollCount++;
            
            if (rollCount > 20) {
                clearInterval(rollInterval);
                
                // Финальный результат
                const result = Math.floor(Math.random() * 6) + 1;
                dice.textContent = result;
                dice.style.transform = 'rotate(0deg)';

                this.processHighLowResult(bet, result, this.currentHighLowBet);
            }
        }, 100);
    },

    // Обработка результата Высоко-Низко
    processHighLowResult: function(bet, result, betType) {
        let win = false;
        let multiplier = 1;
        
        switch(betType) {
            case 'low':
                win = result <= 3;
                multiplier = 2;
                break;
            case 'high':
                win = result >= 4;
                multiplier = 2;
                break;
            case 'exact':
                win = result === 3 || result === 4;
                multiplier = 3;
                break;
            case 'even':
                win = result % 2 === 0;
                multiplier = 2;
                break;
        }
        
        if (win) {
            const winAmount = bet * multiplier;
            User.gameData.balance += winAmount;
            User.gameData.totalWins++;
            User.gameData.sessionStats.amountWon += winAmount;
            
            if (winAmount > User.gameData.biggestWin) {
                User.gameData.biggestWin = winAmount;
            }
            
            Games.showResult('dice', `🎉 Вы угадали! Выпало: ${result}. Выигрыш: ${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`, 'var(--success)');
            Animations.animateBalanceWin();
            Notifications.success(`+${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}! Отличная ставка!`);
        } else {
            User.gameData.sessionStats.amountLost += bet;
            Games.showResult('dice', `😢 Не повезло! Выпало: ${result}`, 'var(--danger)');
        }

        User.saveData();
    }
};