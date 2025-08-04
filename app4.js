const readline = require('readline'); // 1. Подключаем модуль readline

const rl = readline.createInterface({ // 2. Создаём интерфейс для ввода/вывода
  input: process.stdin,               //    Указываем стандартный ввод (клавиатура)
  output: process.stdout              //    и стандартный вывод (экран)
});

rl.question('Введите значение переменной a: ', (input) => { // 3. Задаём вопрос пользователю
  let a = Number(input); // 4. Преобразуем введённую строку в число
  console.log(`Вы ввели: ${a}`); // 5. Выводим результат
  rl.close(); // 6. Закрываем интерфейс (иначе программа не завершится)
});