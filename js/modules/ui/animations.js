// Модуль анимаций
const Animations = {
    // Создание плавающих эмодзи
    createFloatingEmojis: function() {
        const container = document.getElementById('floatingEmojis');
        const emojis = ['🌌', '🚀', '🛸', '☄️', '⭐', '🌠', '🪐', '💫', '👾', '🛰️', '🌍', '🔭', '🧑‍🚀'];
        
        for (let i = 0; i < 40; i++) {
            const emoji = document.createElement('div');
            emoji.className = 'floating-emoji';
            emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            emoji.style.left = `${Math.random() * 100}%`;
            emoji.style.top = `-${Math.random() * 20}px`;
            emoji.style.animationDuration = `${Math.random() * 20 + 20}s`;
            emoji.style.animationDelay = `${Math.random() * 2}s`;
            emoji.style.fontSize = `${Math.random() * 1.5 + 1}rem`;
            container.appendChild(emoji);
        }
    },

    // Создание конфетти
    createConfetti: function() {
        if (!window.userGameData.settings.animations) return;
        
        const container = document.getElementById('confettiContainer');
        const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffffff', '#ff9900'];
        
        for (let i = 0; i < 100; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = `${Math.random() * 100}%`;
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = `${Math.random() * 12 + 8}px`;
            confetti.style.height = `${Math.random() * 12 + 8}px`;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.animation = `confettiFall ${Math.random() * 3 + 2}s linear forwards`;
            container.appendChild(confetti);
            
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.remove();
                }
            }, 5000);
        }
    },

    // Создание денежного дождя для больших выигрышей
    createMoneyRain: function(amount) {
        if (!window.userGameData.settings.animations) return;
        
        const container = document.getElementById('moneyRainContainer');
        const symbols = ['💰', '💵', '💎', '🪙', '💸'];
        
        for (let i = 0; i < 30; i++) {
            const money = document.createElement('div');
            money.className = 'money-rain';
            money.textContent = symbols[Math.floor(Math.random() * symbols.length)];
            money.style.left = `${Math.random() * 100}%`;
            money.style.animationDelay = `${Math.random() * 2}s`;
            money.style.fontSize = `${Math.random() * 20 + 20}px`;
            money.style.color = i % 2 === 0 ? 'gold' : 'silver';
            container.appendChild(money);
            
            setTimeout(() => {
                if (money.parentNode) {
                    money.remove();
                }
            }, 5000);
        }
    },

    // Анимация выигрыша баланса
    animateBalanceWin: function() {
        const balanceElement = document.getElementById('balance');
        balanceElement.classList.add('win-animation');
        setTimeout(() => {
            balanceElement.classList.remove('win-animation');
        }, 1000);
    }
};