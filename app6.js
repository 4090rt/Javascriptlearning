const readline = require('readline');

const readline1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
readline1.question('Введите значение',  (input) => {
    let a = Number(input);
    readline1.close();
const day =["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"];
 switch (a) {
        case 1:
            console.log(`День недели: ${day[0]}`);
            break;
        case 2:
            console.log(`День недели: ${day[1]}`);
            break;
        case 3:
            console.log(`День недели: ${day[2]}`);
            break;
        case 4:
            console.log(`День недели: ${day[3]}`);
            break;
        case 5:
            console.log(`День недели: ${day[4]}`);
            break;
        case 6:
            console.log(`День недели: ${day[5]}`);
            break;
        case 7:
            console.log(`День недели: ${day[6]}`);
            break;
        default:
            console.log('Введите число от 1 до 7');
            break;
    }
});