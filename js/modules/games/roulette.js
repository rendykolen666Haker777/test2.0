// Модуль игры в рулетку
const Roulette = {
    // Числа рулетки
    numbers: [],
    // Текущая ставка
    currentBet: null,

    // Инициализация рулетки
    init: function() {
        const wheel = document.getElementById('rouletteWheel');
        wheel.innerHTML = '';
        this.numbers = [];
        
        // Создаем числа для европейской рулетки (0-36)
        for (let i = 0; i <= 36; i++) {
            const number = document.createElement('div');
            number.className = 'roulette-number';
            number.textContent = i;
            
            // Правильное позиционирование чисел по кругу
            const angle = i * (360 / 37);
            number.style.transform = `rotate(${angle}deg) translate(125px) rotate(-${angle}deg)`;
            
            // Определяем цвет числа
            if (i === 0) {
                number.classList.add('green');
            } else if ([1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(i)) {
                number.classList.add('red');
            } else {
                number.classList.add('black');
            }
            
            wheel.appendChild(number);
            this.numbers.push(i);
        }
    },

    // Выбор ставки в рулетке
    selectBet: function(betType) {
        this.currentBet = betType;
        document.querySelectorAll('.roulette-bet').forEach(btn => {
            btn.classList.remove('selected');
        });
        event.target.classList.add('selected');
    },

    // Вращение рулетки
    spin: function() {
        if (!this.currentBet) {
            Games.showResult('roulette', '❌ Сначала выберите ставку!', 'var(--danger)');
            return;
        }

        const bet = parseFloat(document.getElementById('rouletteBetAmount').value);
        
        if (bet > User.gameData.balance) {
            Games.showResult('roulette', '❌ Недостаточно средств!', 'var(--danger)');
            return;
        }

        User.gameData.balance -= bet;
        User.gameData.totalGames++;
        User.gameData.totalWagered += bet;
        User.gameData.sessionStats.gamesPlayed++;

        const wheel = document.getElementById('rouletteWheel');
        const ball = document.getElementById('rouletteBall');
        
        // Добавляем классы анимации
        wheel.classList.add('spinning');
        ball.classList.add('spinning');
        
        // Анимация вращения
        const winningNumber = Math.floor(Math.random() * 37);
        
        // Показываем анимацию вращения
        Games.showResult('roulette', '🎡 Колесо вращается...', 'var(--info)');
        
        setTimeout(() => {
            // Убираем классы анимации
            wheel.classList.remove('spinning');
            ball.classList.remove('spinning');
            
            this.processResult(bet, winningNumber, this.currentBet);
        }, 4000);
    },

    // Обработка результата рулетки
    processResult: function(bet, winningNumber, betType) {
        let win = false;
        let multiplier = 1;
        
        switch(betType) {
            case 'red':
                win = [1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36].includes(winningNumber);
                multiplier = 2;
                break;
            case 'black':
                win = [2,4,6,8,10,11,13,15,17,20,22,24,26,28,29,31,33,35].includes(winningNumber);
                multiplier = 2;
                break;
            case 'even':
                win = winningNumber !== 0 && winningNumber % 2 === 0;
                multiplier = 2;
                break;
            case 'odd':
                win = winningNumber % 2 === 1;
                multiplier = 2;
                break;
            case '1-18':
                win = winningNumber >= 1 && winningNumber <= 18;
                multiplier = 2;
                break;
            case '19-36':
                win = winningNumber >= 19 && winningNumber <= 36;
                multiplier = 2;
                break;
            case '1st':
                win = winningNumber >= 1 && winningNumber <= 12;
                multiplier = 3;
                break;
            case '2nd':
                win = winningNumber >= 13 && winningNumber <= 24;
                multiplier = 3;
                break;
            case '3rd':
                win = winningNumber >= 25 && winningNumber <= 36;
                multiplier = 3;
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
            
            Games.showResult('roulette', `🎉 Выигрыш! Выпало: ${winningNumber}. Выигрыш: ${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`, 'var(--success)');
            Animations.animateBalanceWin();
            Notifications.success(`+${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}! Удачная ставка!`);
        } else {
            User.gameData.sessionStats.amountLost += bet;
            Games.showResult('roulette', `😢 Не повезло! Выпало: ${winningNumber}`, 'var(--danger)');
        }

        User.saveData();
    }
};