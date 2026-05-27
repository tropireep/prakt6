function checkMailForm() {
    // Звертаємося до нашої форми
    var form = document.emailForm;

    // Перевіряємо ім'я
    if (form.Name.value === "") {
        alert("Будь ласка, введіть своє ім'я.");
        form.Name.focus();
        return false;
    }

    // Перевіряємо тему
    if (form.Subject.value === "") {
        alert("Будь ласка, введіть тему повідомлення.");
        form.Subject.focus();
        return false;
    }

    // Перевіряємо повідомлення
    if (form.Message.value === "") {
        alert("Будь ласка, напишіть текст повідомлення.");
        form.Message.focus();
        return false;
    }

    // Якщо все заповнено - дозволяємо відправку
    return true;
}