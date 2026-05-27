function validateForm() {
    // Отримуємо значення з полів пароля та підтвердження пароля
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    // Перевіряємо, чи збігаються вони
    if (password !== confirmPassword) {
        // Якщо ні — виводимо попередження
        alert("Помилка: Паролі не збігаються! Будь ласка, перевірте правильність вводу.");
        
        // Повертаємо false, щоб форма не відправилася
        return false;
    }

    // Якщо все правильно — імітуємо успішну реєстрацію
    alert("Реєстрація пройшла успішно!");
    return true;
}