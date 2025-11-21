// Вспомогательные функции
const Helpers = {
    // Форматирование числа с разделителями
    formatNumber: function(num) {
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },

    // Генерация случайного числа в диапазоне
    randomInRange: function(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    // Проверка валидности email
    isValidEmail: function(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    },

    // Копирование текста в буфер обмена
    copyToClipboard: function(text) {
        return navigator.clipboard.writeText(text);
    },

    // Получение текущей даты в формате строки
    getCurrentDateString: function() {
        return new Date().toDateString();
    },

    // Проверка, является ли сегодня воскресенье
    isSunday: function() {
        return new Date().getDay() === 0;
    },

    // Создание уникального ID
    generateId: function(prefix = '') {
        return prefix + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
};