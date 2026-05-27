// Знаходимо наш випадаючий список за його ID
const colorSelect = document.getElementById('colorSelect');

// Додаємо обробник події "change" (зміна значення)
colorSelect.addEventListener('change', function() {
    // this.value отримує значення (value) обраного <option>
    // Змінюємо колір фону всього тегу <body>
    document.body.style.backgroundColor = this.value;
});