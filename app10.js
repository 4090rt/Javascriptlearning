const readline = require('readline');

const readline1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
readline1.question('Введите значение',  (input) => {
    let a = Number(input);
    readline1.close();
    let y = 0;
    do{
        if (a>3 && a < 0)
        {
            y = 4;
        }
        else
        {
            y = a * a;
        }
        a--;
    }
    while (y == 0)
    {
          console.log(`Y = ${y}`);
    }
    
});