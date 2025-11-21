// Модуль игры в слоты
const Slots = {
    // Игра в обычные слоты
    play: function() {
        const bet = parseFloat(document.getElementById('betAmount').value);
        
        if (isNaN(bet) || bet < APP_CONSTANTS.MIN_BET || bet > APP_CONSTANTS.MAX_BET) {
            Games.showResult('slots', '❌ Недопустимая сумма ставки!', 'var(--danger)');
            return;
        }
        
        if (bet > User.gameData.balance) {
            Games.showResult('slots', '❌ Недостаточно средств!', 'var(--danger)');
            return;
        }

        User.gameData.balance -= bet;
        User.gameData.totalGames++;
        User.gameData.totalWagered += bet;
        User.gameData.sessionStats.gamesPlayed++;

        // Показываем слот-машину
        const slotMachine = document.getElementById('slotMachine');
        slotMachine.style.display = 'flex';

        const reels = [
            document.getElementById('reel1'),
            document.getElementById('reel2'),
            document.getElementById('reel3')
        ];

        // Сбрасываем анимации побед
        reels.forEach(reel => {
            reel.classList.remove('win');
        });

        // Анимация вращения с улучшенными эффектами
        const symbols = ['🍒', '🍋', '🍊', '🍇', '🔔', '💎', '⭐', '⚡'];
        const spinDuration = 800; // мс
        
        let completedSpins = 0;
        
        reels.forEach((reel, index) => {
            // Начальная анимация
            reel.style.animation = 'reelSpin 0.8s ease-out';
            
            let spinCount = 0;
            const spinInterval = setInterval(() => {
                reel.textContent = symbols[Math.floor(Math.random() * symbols.length)];
                spinCount++;
                
                if (spinCount > 15 + index * 5) {
                    clearInterval(spinInterval);
                    
                    // Финальный результат с задержкой между барабанами
                    setTimeout(() => {
                        const finalSymbol = symbols[Math.floor(Math.random() * symbols.length)];
                        reel.textContent = finalSymbol;
                        reel.style.animation = 'none';
                        
                        completedSpins++;
                        
                        if (completedSpins === reels.length) {
                            setTimeout(() => {
                                this.processResult(bet, reels, symbols);
                            }, 300);
                        }
                    }, 200 * index);
                }
            }, 50);
        });
    },

    // Обработка результата слотов
    processResult: function(bet, reels, symbols) {
        const result = [
            symbols[Math.floor(Math.random() * symbols.length)],
            symbols[Math.floor(Math.random() * symbols.length)],
            symbols[Math.floor(Math.random() * symbols.length)]
        ];

        reels.forEach((reel, index) => {
            reel.textContent = result[index];
        });

        const isWin = result[0] === result[1] && result[1] === result[2];
        const isTwoMatch = result[0] === result[1] || result[1] === result[2] || result[0] === result[2];
        
        if (isWin) {
            const winAmount = bet * 5;
            User.gameData.balance += winAmount;
            User.gameData.totalWins++;
            User.gameData.sessionStats.amountWon += winAmount;
            
            if (winAmount > User.gameData.biggestWin) {
                User.gameData.biggestWin = winAmount;
            }
            
            // Анимации для выигрыша
            reels.forEach(reel => {
                reel.classList.add('win');
            });
            
            document.getElementById('slotMachine').classList.add('jackpot-animation');
            
            Games.showResult('slots', `🎉 ДЖЕКПОТ! Вы выиграли ${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}!`, 'var(--success)');
            Animations.animateBalanceWin();
            Animations.createConfetti();
            Animations.createMoneyRain(winAmount);
            Notifications.success(`+${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}! Поздравляем с джекпотом!`);
            
            setTimeout(() => {
                document.getElementById('slotMachine').classList.remove('jackpot-animation');
            }, 2000);
        } else if (isTwoMatch) {
            const winAmount = bet;
            User.gameData.balance += winAmount;
            User.gameData.totalWins++;
            User.gameData.sessionStats.amountWon += winAmount;
            
            // Анимация для двух совпадений
            reels[0].classList.add('win');
            reels[2].classList.add('win');
            
            Games.showResult('slots', `👍 Неплохо! Два совпадения. Выигрыш: ${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}`, 'var(--warning)');
            Notifications.success(`+${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}! Два совпадения!`);
            
            setTimeout(() => {
                reels[0].classList.remove('win');
                reels[2].classList.remove('win');
            }, 1500);
        } else {
            User.gameData.sessionStats.amountLost += bet;
            Games.showResult('slots', `😢 Повезет в следующий раз!`, 'var(--danger)');
        }

        User.saveData();
    },

    // Игра в бонусные слоты
    playBonus: function() {
        const bet = parseFloat(document.getElementById('betAmount').value);
        
        if (isNaN(bet) || bet < APP_CONSTANTS.MIN_BET || bet > APP_CONSTANTS.MAX_BET) {
            Games.showResult('slots', '❌ Недопустимая сумма ставки!', 'var(--danger)');
            return;
        }
        
        if (bet > User.gameData.balance) {
            Games.showResult('slots', '❌ Недостаточно средств!', 'var(--danger)');
            return;
        }

        User.gameData.balance -= bet;
        User.gameData.totalGames++;
        User.gameData.totalWagered += bet;
        User.gameData.sessionStats.gamesPlayed++;

        // Показываем бонусные слоты
        const bonusSlotMachine = document.getElementById('bonusSlotMachine');
        bonusSlotMachine.style.display = 'flex';

        const reels = [
            document.getElementById('bonusReel1'),
            document.getElementById('bonusReel2'),
            document.getElementById('bonusReel3'),
            document.getElementById('bonusReel4'),
            document.getElementById('bonusReel5')
        ];

        // Сбрасываем класс wild и анимации
        reels.forEach(reel => {
            reel.classList.remove('wild');
            reel.style.animation = 'reelSpin 0.8s ease-out';
        });

        // Анимация вращения для бонусных слотов
        const symbols = ['🍒', '🍋', '🍊', '🍇', '🔔', '💎', '⭐', '⚡', '🌟', '💰'];
        
        let completedSpins = 0;
        
        reels.forEach((reel, index) => {
            let spinCount = 0;
            const spinInterval = setInterval(() => {
                reel.textContent = symbols[Math.floor(Math.random() * symbols.length)];
                spinCount++;
                
                if (spinCount > 20 + index * 3) {
                    clearInterval(spinInterval);
                    
                    // Финальный результат с задержкой
                    setTimeout(() => {
                        reel.style.animation = 'none';
                        completedSpins++;
                        
                        if (completedSpins === reels.length) {
                            setTimeout(() => {
                                this.processBonusResult(bet, reels, symbols);
                            }, 400);
                        }
                    }, 150 * index);
                }
            }, 40);
        });
    },

    // Обработка результата бонусных слотов
    processBonusResult: function(bet, reels, symbols) {
        const result = [];
        let wildCount = 0;
        
        reels.forEach((reel, index) => {
            // 10% шанс на вайлд-символ
            if (Math.random() < 0.1) {
                result.push('🌟');
                reel.textContent = '🌟';
                reel.classList.add('wild');
                wildCount++;
            } else {
                const symbol = symbols[Math.floor(Math.random() * symbols.length)];
                result.push(symbol);
                reel.textContent = symbol;
            }
        });

        // Подсчет совпадений с учетом вайлд-символов
        let matches = 0;
        let maxMatches = 0;
        
        for (let i = 0; i < result.length - 1; i++) {
            if (result[i] === result[i+1] || result[i] === '🌟' || result[i+1] === '🌟') {
                matches++;
                if (matches > maxMatches) maxMatches = matches;
            } else {
                matches = 0;
            }
        }
        
        // Определение выигрыша
        if (maxMatches >= 4) {
            const winAmount = bet * 10;
            User.gameData.balance += winAmount;
            User.gameData.totalWins++;
            User.gameData.sessionStats.amountWon += winAmount;
            
            if (winAmount > User.gameData.biggestWin) {
                User.gameData.biggestWin = winAmount;
            }
            
            Games.showResult('slots', `🎉 СУПЕР ДЖЕКПОТ! ${maxMatches+1} совпадений! Выигрыш: ${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}!`, 'var(--success)');
            Animations.createConfetti();
            Animations.createMoneyRain(winAmount);
            Notifications.success(`+${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}! Невероятная удача!`);
        } else if (maxMatches >= 2) {
            const winAmount = bet * (maxMatches + 1);
            User.gameData.balance += winAmount;
            User.gameData.totalWins++;
            User.gameData.sessionStats.amountWon += winAmount;
            Games.showResult('slots', `🎉 ${maxMatches+1} совпадений! Выигрыш: ${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}!`, 'var(--warning)');
            Notifications.success(`+${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}! Отличный результат!`);
        } else {
            User.gameData.sessionStats.amountLost += bet;
            Games.showResult('slots', `😢 Повезет в следующий раз!`, 'var(--danger)');
        }

        User.saveData();
    }
};