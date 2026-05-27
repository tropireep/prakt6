function checkQuiz() {
    // Отримуємо обране значення з випадаючого списку
    const selectedAnswer = document.getElementById('answerSelect').value;

    // Перевіряємо правильність (птах літає)
    if (selectedAnswer === 'bird') {
        alert("Правильно! Птах дійсно літає. Молодець!");
    } else {
        alert("Неправильно. Спробуй подумати ще раз!");
    }
}