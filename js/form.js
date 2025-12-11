document.getElementById('orderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    let phone = document.getElementById('phone').value;
    
    // Преобразуем визуальный формат в формат для PHP
    phone = phone.replace(/[^\d+]/g, ''); // Убираем все кроме цифр и +
    
    if (!name || !phone || phone.length !== 13 || !phone.startsWith('+375')) {
        alert('Пожалуйста, правильно заполните все поля.');
        return;
    }
    
    // Проверяем код оператора как в PHP
    const operatorCode = phone.substring(4, 6);
    const validCodes = ['29', '25', '33', '44'];
    if (!validCodes.includes(operatorCode)) {
        alert('Пожалуйста, используйте код оператора: 29, 25, 33 или 44.');
        return;
    }
    
    // Отправляем данные
    const form = document.getElementById('orderForm');
    const hiddenPhone = document.createElement('input');
    hiddenPhone.type = 'hidden';
    hiddenPhone.name = 'phone';
    hiddenPhone.value = phone;
    form.appendChild(hiddenPhone);
    
    // Отправляем форму
    form.submit();
});

// Маска с визуальным форматированием
document.getElementById('phone').addEventListener('focus', function() {
    this.placeholder = '';
    if (!this.value | this.value.trim() === '') {
        this.value = '+375';
    }
});

document.getElementById('phone').addEventListener('input', function(e) {
    let value = this.value;
    
    if (!value.startsWith('+375')) {
        value = '+375';
    }
    
    let digits = value.substring(4).replace(/\D/g, '');
    
    if (digits.length > 9) {
        digits = digits.substring(0, 9);
    }
    
    // Визуальное форматирование для пользователя
    let formatted = '+375 ';
    if (digits.length > 0) {
        formatted += digits.substring(0, 2);
        if (digits.length > 2) {
            formatted += ' ' + digits.substring(2, 5);
            if (digits.length > 5) {
                formatted += '-' + digits.substring(5, 7);
                if (digits.length > 7) {
                    formatted += '-' + digits.substring(7, 9);
                }
            }
        }
    }
    
    this.value = formatted;
});