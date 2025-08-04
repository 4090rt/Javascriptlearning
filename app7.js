const readline = require('readline'); // 1. Подключаем модуль readline

const rl = readline.createInterface({ // 2. Создаём интерфейс для ввода/вывода
  input: process.stdin,               //    Указываем стандартный ввод (клавиатура)
  output: process.stdout              //    и стандартный вывод (экран)
});

rl.question('Введите значение переменной a: ', (input) => { // 3. Задаём вопрос пользователю
  let a = Number(input); // 4. Преобразуем введённую строку в число
  console.log(`Вы ввели: ${a}`); // 5. Выводим результат
  
  rl.question('Введите значение переменной b: ', (input2) => { // 3. Задаём вопрос пользователю
    let b = Number(input2); // 4. Преобразуем введённую строку в число
    console.log(`Вы ввели: ${b}`); // 5. Выводим результат
    
    let c = 0;

    for (let i = 0; i < a; i++) {
      c += b + (i + 10);
    }
    console.log(c);
    rl.close(); // 6. Закрываем интерфейс (иначе программа не завершится)
  });
});