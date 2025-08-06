const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Введите значение 1: ', (input) => {
    let prompt1 = parseInt(input); // Преобразование в число
    let kolvo = 0;
    let sum = 0;
    let first_num1 = prompt1;
    let obratnoe = 0;
    let max_num2 = 0;
    let sum_5 = 0;
    let kolichestvo_chet = 0;

    while (prompt1 != 0) {
        kolvo++;
        let mt = prompt1 % 10;
        sum += mt; // Корректное накапливание суммы
        obratnoe = obratnoe * 10 + mt; // Создание обратного числа
        prompt1 = Math.floor(prompt1 / 10); // Изменение prompt1 на след. цифру

        if (mt > max_num2) {
            max_num2 = mt;
        }
        if (mt > 5) {
            sum_5 += mt;
        }
        if (mt % 2 == 0) {
            kolichestvo_chet++;
        }
    }

    console.log(`Первая цифра числа: ${first_num1}`);
    console.log(`Обратное число: ${obratnoe}`);
    console.log(`Количество четных цифр: ${kolichestvo_chet}`);
    console.log(`Сумма чисел больше 5: ${sum_5}`);
    console.log(`Самая большая цифра: ${max_num2}`);
    
    rl.close();
});