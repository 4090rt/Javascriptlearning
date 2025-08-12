const readline = require('readline');

class PlayGame {
  constructor(min = 1, max = 10) {
    this.min = min;
    this.max = max;
    this.random = Math.floor(Math.random() * (max - min + 1)) + min;
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  play() {
    console.log(`Выбери число от ${this.min} до ${this.max}`);

    this.rl.on('line', (input) => {
      try {
        const guessedNumber = parseInt(input, 10);
        if (Number.isNaN(guessedNumber)) {
          throw new Error('Введите число');
        }

        if (guessedNumber === this.random) {
          console.log('Ты угадал!');
          this.rl.close();
          return;
        }

        if (guessedNumber > this.random) {
          console.log('Загаданное число меньше');
        } else {
          console.log('Загаданное число больше');
        }
      } catch (er) {
        console.error('Ошибка', er.message);
      }
    });
  }
}

if (require.main === module) {
  const game = new PlayGame(1, 10);
  game.play();
}

module.exports = PlayGame;