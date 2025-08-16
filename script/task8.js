document.write('<h1>Задача 8</h1>')
document.write('<h2>Дано одновимірний масив, у якому зберігається певна виграшна сума (елементи заповнюються випадковим чином значеннями від -500 до 500). Надаючи користувачу можливість вибирати номери елементів  (поки він не відмовиться). Знаходити сумарний виграш.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

  

   function getRandomWinnings(minNum, maxNum, count = 1000) {
      let winnings = []
      for (let i = 0; i < count; i++) {
         winnings.push(Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum)
      }
      return winnings
   }


   function calculateTotalWinnings(winnings) {
      let total = 0
      let continueChoosing = true
      let chosenNumbers = []

      while (continueChoosing) {
         let choice = parseInt(prompt('Виберіть номер елемента від 0 до 1000 або введіть -1 для виходу:'))
         if(chosenNumbers.includes(choice)) {
            alert('Ви вже вибрали цей номер. Спробуйте ще раз.')
            continue
         }
         chosenNumbers.push(choice)
         
         if (choice === -1) {
            continueChoosing = false
          }
         if (choice >= 0 && choice < winnings.length) {
            total += winnings[choice]
            alert(`Ви вибрали елемент ${choice} зі значенням ${winnings[choice]}. Виграш: ${total}`)
         }
      }
      document.write(`<h3>Загальний виграш: ${total}</h3>`)
   }
   
   const winnings = getRandomWinnings(-500, 500)
   calculateTotalWinnings(winnings)
   
}


