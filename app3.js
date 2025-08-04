let a = require("readline");
const r1 = readline.CreateInterface({
    input: process.stdin,
    output: process.stdout
})
rl.question('Введите значение переменной a: ', (input) => { 
  let a = Number(input); 
  rl.close(); 
});
let b = input % 10;
let c = input / 100;
if (b == c){
    console.log('верно');
}
else{
    console.log('не верно');
}