function Age(name, birthYear, currentYear) {
    let age = currentYear - birthYear;
    return name + ", Ваш возраст " + age;
}

let name = prompt("Введите ваше имя");
let currentYear = Number(prompt("Введите сегодняшний год"));
let birthYear = Number(prompt("Введите ваш год рождения"));

alert(Age(name, birthYear, currentYear));



function Example() {
    let num1 = Math.floor(Math.random() * 20) + 1;
    let num2 = Math.floor(Math.random() * 20) + 1;

    let operators = ["+", "-", "*", "/"];
    let operator = operators[Math.floor(Math.random() * operators.length)];

    let answer;

    if (operator == "+") {
        answer = num1 + num2;
    }

    if (operator == "-") {
        answer = num1 - num2;
    }

    if (operator == "*") {
        answer = num1 * num2;
    }

    if (operator == "/") {
        answer = num1 / num2;
    }

    let userAnswer = Number(prompt(num1 + " " + operator + " " + num2));

    if (userAnswer == answer) {
        alert("Ваш ответ верный - " + userAnswer);
    } else {
        alert("Ваш ответ не верный - " + userAnswer + "! Правильный ответ - " + answer);
    }
}

let count = Number(prompt("Введите количество примеров"));

for (let i = 0; i < count; i++) {
    Example();
}