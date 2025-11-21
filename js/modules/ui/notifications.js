// Модуль уведомлений
const Notifications = {
    // Показать уведомление
    show: function(message, type = 'info') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.style.transform = 'translateX(0)';
        
        if (notification.timeoutId) {
            clearTimeout(notification.timeoutId);
        }
        
        notification.timeoutId = setTimeout(() => {
            notification.style.transform = 'translateX(150%)';
        }, 3500);
    },

    // Показать успешное уведомление
    success: function(message) {
        this.show(message, 'success');
    },

    // Показать уведомление об ошибке
    error: function(message) {
        this.show(message, 'error');
    },

    // Показать информационное уведомление
    info: function(message) {
        this.show(message, 'info');
    }
};