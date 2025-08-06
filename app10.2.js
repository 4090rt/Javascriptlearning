const readline = require('readline');

const readline1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

readline1.question('Введите значение: ', (input) => {
    let a = Number(input);
    readline1.close();
    
    let b = 0;
    let c = 0;
    let i = 0;
    
    while (c < a) {
        let d = Math.floor(Math.random() * 20); // Пример генерации случайного числа для d
        if (d != 0 && d <= 10) { // Пример условия, при котором b увеличивается
            b++;
        }
        c++; // Увеличиваем c, чтобы выйти из цикла (на настоящий момент это просто счетчик)
    }
    
    // Процент брака можно рассчитать только после выхода из цикла
    let percentage = (b / a) * 100;
    
    console.log(`Процент брака: ${percentage}%`);
});