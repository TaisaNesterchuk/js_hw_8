document.write('<h1>Задача 5</h1>')
document.write('<h2>Дано послідовність оцінок учня. Підрахувати кількість: 1)	двійок; 2)	кількість хороших оцінок (добре, відмінно); 3)	кількість оцінок, які нижче середнього.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let grades = [2, 3, 4, 5, 2, 4, 5, 3, 2, 4]

   function getAverage(grades) {
      let total = 0
      for (let i= 0; i < grades.length; i++) {
         total += grades[i]
      }
      return total / grades.length
   }

   function getCountGrades(grades, average) {
      let countTwos = 0
      let countGoodGrades = 0
      let countBelowAverage = 0

      for (let i= 0; i < grades.length; i++) {
         if (grades[i] === 2) {
            countTwos++
         }
         if (grades[i] >= 4) {
            countGoodGrades++
         }
         if (grades[i] < average) {
            countBelowAverage++
         }
      }
      return [countTwos, countGoodGrades, countBelowAverage]
   }

   function displayResults(countTwos, countGoodGrades, countBelowAverage) {
      document.write(`<p>Оцінки учня: ${grades}</p>`)
      document.write('<ul>')
      document.write(`<li>Кількість двійок: ${countTwos}</li>`)
      document.write(`<li>Кількість хороших оцінок: ${countGoodGrades}</li>`)
      document.write(`<li>Кількість оцінок нижче середнього: ${countBelowAverage}</li>`)
      document.write('</ul>')
   }

   const average = getAverage(grades)
   const [countTwos, countGoodGrades, countBelowAverage] = getCountGrades(grades, average)
   displayResults(countTwos, countGoodGrades, countBelowAverage)

}


