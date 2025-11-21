// Модуль игры в блэкджек
const Blackjack = {
    // Состояние игры
    gameState: {
        deck: [],
        playerHand: [],
        dealerHand: [],
        playerScore: 0,
        dealerScore: 0,
        bet: 0,
        gameActive: false
    },

    // Создание колоды
    createDeck: function() {
        const suits = ['♥', '♦', '♣', '♠'];
        const values = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
        const deck = [];
        
        for (let suit of suits) {
            for (let value of values) {
                deck.push({ suit, value });
            }
        }
        
        // Перемешиваем колоду
        return this.shuffleDeck(deck);
    },

    // Перемешивание колоды
    shuffleDeck: function(deck) {
        for (let i = deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [deck[i], deck[j]] = [deck[j], deck[i]];
        }
        return deck;
    },

    // Начало игры в блэкджек
    start: function() {
        const bet = parseFloat(document.getElementById('blackjackBetAmount').value);
        
        if (isNaN(bet) || bet < APP_CONSTANTS.MIN_BET || bet > APP_CONSTANTS.MAX_BET) {
            Games.showResult('blackjack', '❌ Недопустимая сумма ставки!', 'var(--danger)');
            return;
        }
        
        if (bet > User.gameData.balance) {
            Games.showResult('blackjack', '❌ Недостаточно средств!', 'var(--danger)');
            return;
        }

        User.gameData.balance -= bet;
        User.gameData.totalGames++;
        User.gameData.totalWagered += bet;
        User.gameData.sessionStats.gamesPlayed++;

        // Инициализация игры
        this.gameState = {
            deck: this.createDeck(),
            playerHand: [],
            dealerHand: [],
            playerScore: 0,
            dealerScore: 0,
            bet: bet,
            gameActive: true
        };

        // Раздаем начальные карты с анимациями
        this.gameState.playerHand.push(this.gameState.deck.pop());
        this.gameState.dealerHand.push(this.gameState.deck.pop());
        this.gameState.playerHand.push(this.gameState.deck.pop());
        this.gameState.dealerHand.push(this.gameState.deck.pop());

        // Обновляем интерфейс с анимациями
        this.updateUI(true);
        
        // Активируем кнопки
        document.getElementById('hitButton').disabled = false;
        document.getElementById('standButton').disabled = false;
        document.getElementById('doubleButton').disabled = false;
        document.getElementById('dealButton').disabled = true;

        Games.showResult('blackjack', 'Ваш ход! Выберите действие.', 'var(--info)');
    },

    // Обновление интерфейса блэкджека
    updateUI: function(withAnimations = false) {
        const playerCards = document.getElementById('playerCards');
        const dealerCards = document.getElementById('dealerCards');
        
        playerCards.innerHTML = '';
        dealerCards.innerHTML = '';
        
        // Карты игрока
        this.gameState.playerHand.forEach((card, index) => {
            const cardElement = this.createCardElement(card, false);
            if (withAnimations) {
                cardElement.classList.add('dealing');
                cardElement.style.animationDelay = `${index * 0.3}s`;
            }
            playerCards.appendChild(cardElement);
        });
        
        // Карты дилера (первая закрыта)
        this.gameState.dealerHand.forEach((card, index) => {
            const isHidden = index === 0 && this.gameState.gameActive;
            const cardElement = this.createCardElement(card, isHidden);
            if (withAnimations) {
                cardElement.classList.add('dealing');
                cardElement.style.animationDelay = `${index * 0.3 + 0.6}s`;
            }
            dealerCards.appendChild(cardElement);
        });
        
        // Обновляем счет
        this.gameState.playerScore = this.calculateScore(this.gameState.playerHand);
        this.gameState.dealerScore = this.calculateScore(this.gameState.dealerHand);
        
        document.getElementById('playerScore').textContent = `Счет: ${this.gameState.playerScore}`;
        document.getElementById('dealerScore').textContent = `Счет: ${this.gameState.gameActive ? '?' : this.gameState.dealerScore}`;
    },

    // Создание элемента карты
    createCardElement: function(card, isHidden) {
        const cardElement = document.createElement('div');
        cardElement.className = 'blackjack-card';
        
        if (isHidden) {
            cardElement.classList.add('back');
            cardElement.innerHTML = '<div>?</div>';
        } else {
            const isRed = card.suit === '♥' || card.suit === '♦';
            cardElement.classList.add(isRed ? 'red' : 'black');
            
            cardElement.innerHTML = `
                <div class="card-value">${card.value}</div>
                <div class="card-suit">${card.suit}</div>
                <div class="card-value" style="transform: rotate(180deg);">${card.value}</div>
            `;
        }
        
        return cardElement;
    },

    // Подсчет очков в блэкджеке
    calculateScore: function(hand) {
        let score = 0;
        let aces = 0;
        
        for (let card of hand) {
            if (card.value === 'A') {
                aces++;
                score += 11;
            } else if (['K', 'Q', 'J'].includes(card.value)) {
                score += 10;
            } else {
                score += parseInt(card.value);
            }
        }
        
        // Корректируем тузы
        while (score > 21 && aces > 0) {
            score -= 10;
            aces--;
        }
        
        return score;
    },

    // Действия в блэкджеке
    hit: function() {
        if (!this.gameState.gameActive) return;
        
        this.gameState.playerHand.push(this.gameState.deck.pop());
        
        // Анимация новой карты
        const playerCards = document.getElementById('playerCards');
        const newCard = this.gameState.playerHand[this.gameState.playerHand.length - 1];
        const cardElement = this.createCardElement(newCard, false);
        cardElement.classList.add('dealing');
        playerCards.appendChild(cardElement);
        
        // Обновляем счет после анимации
        setTimeout(() => {
            this.updateUI();
            
            if (this.gameState.playerScore > 21) {
                this.endGame('player_bust');
            }
        }, 600);
    },

    stand: function() {
        if (!this.gameState.gameActive) return;
        
        this.gameState.gameActive = false;
        
        // Анимация переворота карты дилера
        const dealerCards = document.getElementById('dealerCards');
        if (dealerCards.firstChild) {
            dealerCards.firstChild.classList.add('flipping');
            
            setTimeout(() => {
                // Обновляем карту дилера
                dealerCards.innerHTML = '';
                this.gameState.dealerHand.forEach((card, index) => {
                    const cardElement = this.createCardElement(card, false);
                    dealerCards.appendChild(cardElement);
                });
                
                // Дилер добирает карты до 17
                let cardIndex = 0;
                const dealerHit = () => {
                    if (this.gameState.dealerScore < 17) {
                        this.gameState.dealerHand.push(this.gameState.deck.pop());
                        this.gameState.dealerScore = this.calculateScore(this.gameState.dealerHand);
                        
                        const newCard = this.gameState.dealerHand[this.gameState.dealerHand.length - 1];
                        const cardElement = this.createCardElement(newCard, false);
                        cardElement.classList.add('dealing');
                        cardElement.style.animationDelay = `${cardIndex * 0.5}s`;
                        dealerCards.appendChild(cardElement);
                        
                        cardIndex++;
                        setTimeout(dealerHit, 600);
                    } else {
                        this.updateUI();
                        this.determineWinner();
                    }
                };
                
                dealerHit();
            }, 600);
        }
    },

    double: function() {
        if (!this.gameState.gameActive) return;
        
        if (this.gameState.bet * 2 > User.gameData.balance) {
            Games.showResult('blackjack', '❌ Недостаточно средств для удвоения!', 'var(--danger)');
            return;
        }
        
        User.gameData.balance -= this.gameState.bet;
        this.gameState.bet *= 2;
        
        this.hit();
        if (this.gameState.gameActive) {
            this.stand();
        }
    },

    // Определение победителя в блэкджеке
    determineWinner: function() {
        if (this.gameState.dealerScore > 21) {
            this.endGame('dealer_bust');
        } else if (this.gameState.playerScore > this.gameState.dealerScore) {
            this.endGame('player_win');
        } else if (this.gameState.playerScore < this.gameState.dealerScore) {
            this.endGame('dealer_win');
        } else {
            this.endGame('push');
        }
    },

    // Завершение игры в блэкджеке
    endGame: function(result) {
        let message = '';
        let color = '';
        let winAmount = 0;
        
        switch(result) {
            case 'player_bust':
                message = '❌ Перебор! Вы проиграли.';
                color = 'var(--danger)';
                User.gameData.sessionStats.amountLost += this.gameState.bet;
                break;
            case 'dealer_bust':
                message = '🎉 Дилер перебрал! Вы выиграли!';
                color = 'var(--success)';
                winAmount = this.gameState.bet * 2;
                User.gameData.balance += winAmount;
                User.gameData.totalWins++;
                User.gameData.sessionStats.amountWon += winAmount;
                break;
            case 'player_win':
                message = '🎉 Вы выиграли!';
                color = 'var(--success)';
                winAmount = this.gameState.bet * 2;
                User.gameData.balance += winAmount;
                User.gameData.totalWins++;
                User.gameData.sessionStats.amountWon += winAmount;
                break;
            case 'dealer_win':
                message = '❌ Дилер выиграл.';
                color = 'var(--danger)';
                User.gameData.sessionStats.amountLost += this.gameState.bet;
                break;
            case 'push':
                message = '🤝 Ничья! Ставка возвращена.';
                color = 'var(--warning)';
                User.gameData.balance += this.gameState.bet;
                break;
        }
        
        Games.showResult('blackjack', message, color);
        
        if (winAmount > 0) {
            if (winAmount > User.gameData.biggestWin) {
                User.gameData.biggestWin = winAmount;
            }
            
            Animations.animateBalanceWin();
            Notifications.success(`+${winAmount.toFixed(2)} ${APP_CONSTANTS.CURRENCY}! Победа в блэкджеке!`);
        }
        
        // Деактивируем кнопки
        document.getElementById('hitButton').disabled = true;
        document.getElementById('standButton').disabled = true;
        document.getElementById('doubleButton').disabled = true;
        document.getElementById('dealButton').disabled = false;
        
        this.gameState.gameActive = false;
        User.saveData();
    }
};