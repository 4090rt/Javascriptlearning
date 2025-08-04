const readline = require('readline');

const readline1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
readline1.question('Введите значение',  (input) => {
    let a = Number(input);
    readline1.close();

    switch (a % 10)
    {
        case 1:
            console.log(`Мне ${a} год`); break;
    }
    switch (a % 10)
    {
        case 2:
            console.log(`Мне ${a} года`); break;
    }
    switch (a % 10)
    {
        case 3:
            console.log(`Мне ${a} года`); break;
    }
    switch(a % 10)
    {
        case 4:
            console.log(`Мне ${a} года`); break;
    }
    switch(a % 10)
    {
        case 5:
             console.log(`Мне ${a} лет`); break;
    }
      switch (x % 10)
    {
         case 5:
            comsole.log(`мне ${x} лет`); break;
    }
  switch (x % 10)
  {
      case 6:
           comsole.log(`мне ${x} лет`); break; 
  }
  switch (x % 10)
  {
      case 7:
           comsole.log(`мне ${x} лет`);  break;
  }
  switch (x % 10)
  {
      case 8:
          comsole.log(`мне ${x} лет`); break;
  }
  switch (x % 10)
  {
      case 9:
           comsole.log(`мне ${x} лет`); break;
  }
});