const args = process.argv.slice(2);
const [a, operator, b] = args;

if (!a || !operator || !b) {
    console.log('Использование: node script.js <число> <оператор> <число>');
    process.exit(1);
}

const num1 = parseFloat(a);
const num2 = parseFloat(b);

if (isNaN(num1) || isNaN(num2)) {
    console.log('Ошибка: оба аргумента должны быть числами!');
    process.exit(1);
}

const step = () => {
    let r = 1;
    for (let i = 0; i < num2; i++) {
        r *= num1;
    }
    return r;
};

const sqrt = () => {
    return Math.sqrt(num1);
};

const calculate = () => {
    let result;
    switch (operator) {
        case '+': result = num1 + num2; break;
        case '-': result = num1 - num2; break;
        case '*': result = num1 * num2; break;
        case '/': 
            if (num2 === 0) {
                console.log('Ошибка: деление на ноль!');
                process.exit(1);
            }
            result = num1 / num2; 
            break;
        case '**': result = step(); break;
        case '//': result = sqrt(); break;
        default: 
            console.log('Неизвестный оператор!'); 
            process.exit(1);
    }
    console.log(`Результат: ${result}`);
    return result;
};

calculate();