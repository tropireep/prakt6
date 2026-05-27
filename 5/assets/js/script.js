function calculateSum() {
    // 1. Отримуємо значення з полів вводу (у вигляді тексту)
    const num1Value = document.getElementById('num1').value;
    const num2Value = document.getElementById('num2').value;

    // 2. Перевіряємо, чи користувач не залишив поля порожніми
    if (num1Value === "" || num2Value === "") {
        alert("Будь ласка, введіть обидва числа!");
        return; // Зупиняємо виконання функції
    }

    // 3. Перетворюємо текстові значення у числа з плаваючою крапкою (дробові)
    const num1 = parseFloat(num1Value);
    const num2 = parseFloat(num2Value);

    // 4. Обчислюємо суму
    const sum = num1 + num2;

    // 5. Записуємо результат у третє поле
    document.getElementById('result').value = sum;
    
    // Якщо хочеш, щоб додатково вистрибувало віконце з результатом, розкоментуй нижній рядок:
    // alert("Результат додавання: " + sum);
}