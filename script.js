'use strict';

// Игра «Угадай число» из лабораторной работы № 6.
function startGame() {
    const minNumber = 1;
    const maxNumber = 10;
    const maxAttempts = 5;
    const secretNumber = Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;

    alert('Я загадала число от 1 до 10. Попробуйте угадать его за 5 попыток!');

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        const answer = prompt(`Попытка ${attempt} из ${maxAttempts}. Введите целое число от 1 до 10:`);

        if (answer === null) {
            alert(`Игра отменена. Загаданное число было: ${secretNumber}.`);
            return;
        }

        const userNumber = Number(answer.trim());
        if (answer.trim() === '' || !Number.isInteger(userNumber) ||
            userNumber < minNumber || userNumber > maxNumber) {
            alert('Ошибка ввода! Нужно ввести целое число от 1 до 10.');
            attempt--;
            continue;
        }

        if (userNumber === secretNumber) {
            alert(`Поздравляю! Вы угадали число ${secretNumber}!`);
            return;
        }
        alert(userNumber < secretNumber
            ? 'Загаданное число БОЛЬШЕ вашего.'
            : 'Загаданное число МЕНЬШЕ вашего.');
    }
    alert(`Попытки закончились! Вы не угадали. Загаданное число: ${secretNumber}.`);
}

document.getElementById('start-game').addEventListener('click', () => {
    do {
        startGame();
    } while (confirm('Хотите сыграть ещё раз?'));
    alert('Спасибо за игру! До свидания!');
});

// Первая форма: валидация выполняется средствами HTML5.
// После успешной проверки выводим данные на страницу.
document.getElementById('callback-form').addEventListener('submit', function (event) {
    event.preventDefault();
    if (!this.reportValidity()) return;

    const data = new FormData(this);
    document.getElementById('callback-result').textContent =
        `Заявка принята! Имя: ${data.get('name')}; телефон: ${data.get('phone')}; ` +
        `почта: ${data.get('email')}; удобное время: ${data.get('time')}.`;
    this.reset();
});

// Вторая форма: собственная проверка на JavaScript.
// Атрибут novalidate отключает встроенную проверку браузера.
document.getElementById('subscribe-form').addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('subscribe-name').value.trim();
    const email = document.getElementById('subscribe-email').value.trim();
    const ageValue = document.getElementById('subscribe-age').value.trim();
    const age = Number(ageValue);

    const errors = {
        name: document.getElementById('name-error'),
        email: document.getElementById('email-error'),
        age: document.getElementById('age-error')
    };
    Object.values(errors).forEach(element => element.textContent = '');

    let isValid = true;

    if (name.length < 2) {
        errors.name.textContent = 'Введите имя длиной не менее двух символов.';
        isValid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        errors.email.textContent = 'Введите корректный адрес электронной почты.';
        isValid = false;
    }
    if (ageValue === '' || !Number.isInteger(age) || age < 1 || age > 120) {
        errors.age.textContent = 'Укажите целый возраст от 1 до 120 лет.';
        isValid = false;
    }

    const result = document.getElementById('subscribe-result');
    if (!isValid) {
        result.textContent = 'Пожалуйста, исправьте ошибки в форме.';
        result.classList.add('error-result');
        return;
    }

    result.classList.remove('error-result');
    result.textContent = `Подписка оформлена! Имя: ${name}; электронная почта: ${email}; возраст: ${age}.`;
    this.reset();
});

// Изменение CSS первого элемента: цвет заголовка.
document.getElementById('change-title').addEventListener('click', () => {
    const title = document.getElementById('page-title');
    title.style.color = title.style.color === 'rgb(190, 75, 120)' ? '#3657a7' : '#be4b78';
});

// Изменение CSS второго элемента: оформление блока с вводным описанием.
document.getElementById('highlight-intro').addEventListener('click', () => {
    const intro = document.getElementById('intro-text');
    intro.classList.toggle('highlighted');
});
