// Константы приложения
const APP_CONSTANTS = {
    CURRENCY: 'CC',
    MIN_BET: 10,
    MAX_BET: 1000,
    MIN_DEPOSIT: 250,
    MAX_DEPOSIT: 250000,
    MIN_WITHDRAW: 2000,
    MAX_WITHDRAW: 100000,
    ADMIN_PASSWORD: 'ADMIN12345',
    DEFAULT_BALANCE: 1000.00
};

// Промокоды по умолчанию
const DEFAULT_PROMO_CODES = {
    "WELCOME100": 100,
    "FIRSTDEPOSIT": 200,
    "COSMIC500": 500
};

// Уровни кешбека
const CASHBACK_LEVELS = [
    { level: 1, percent: 5, requirement: 0 },
    { level: 2, percent: 6, requirement: 10000 },
    { level: 3, percent: 7, requirement: 50000 },
    { level: 4, percent: 8, requirement: 100000 },
    { level: 5, percent: 9, requirement: 175000 },
    { level: 6, percent: 10, requirement: 350000 },
    { level: 7, percent: 11, requirement: 500000 },
    { level: 8, percent: 12, requirement: 1000000 },
    { level: 9, percent: 13, requirement: 5000000 },
    { level: 10, percent: 14, requirement: 15000000 },
    { level: 11, percent: 15, requirement: 55000000 },
    { level: 12, percent: 17, requirement: 75000000 },
    { level: 13, percent: 20, requirement: 125000000 }
];