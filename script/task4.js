document.write('<h1>Задача 4</h1>')
document.write('<h2>Дано послідовність номерів автомобілів. Підрахувати кількість номерів, які : •	починаються на букву «А»; • перша і остання літери співпадають; •	складаються з більше ніш 5 символів.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let carNumbers = ["AA1234B", "BK567C", "CA9012C", "AI3456HA", "BH789", "AX1122M", "KA3344", "AM5566", "BC7788", "KI90O"]

   function countCarNumbers(carNumbers) {
      let countStartsWithA = 0
      let countFirstLastMatch = 0
      let countMoreThanFiveChars = 0

      for (let i = 0; i < carNumbers.length; i++) {
         if (carNumbers[i][0] === 'A') {
            countStartsWithA++
         }
         if (carNumbers[i][0] === carNumbers[i][carNumbers[i].length - 1]) {
            countFirstLastMatch++
         }
         if (carNumbers[i].length > 5) {
            countMoreThanFiveChars++
         }
      }
      document.write(`<h3>Кількість номерів, які починаються на букву "А": ${countStartsWithA}</h3>`)
      document.write(`<h3>Кількість номерів, де перша і остання літери співпадають: ${countFirstLastMatch}</h3>`)
      document.write(`<h3>Кількість номерів, які складаються з більше ніж 5 символів: ${countMoreThanFiveChars}</h3>`)
   }


   document.write('<h3>Номери автомобілів:</h3>')
   document.write('<ul>')
   for (let i = 0; i < carNumbers.length; i++) {
      document.write(`<li>${carNumbers[i]}</li>`)
   }
   
   countCarNumbers(carNumbers)

}


