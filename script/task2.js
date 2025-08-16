document.write('<h1>Задача 2</h1>')
document.write('<h2>Дано масив, який зберігає кількість відвідувачів магазину протягом тижня. Вивести на екран: • номери днів, протягом яких кількість відвідувачів була меншою за 20; • номери днів, коли кількість відвідувачів була мінімальною; • номери днів, коли кількість відвідувачів була максимальною; • загальну кількість клієнтів у робочі дні та окремо загальну кількість клієнтів на вихідних.</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let visitors = [16, 22, 16, 25, 38, 50, 43]

   function getVisitorsByAmount(visitors) {
      let daysWithFewVisitors = []

      for (let i = 0; i < visitors.length; i++) {
         if (visitors[i] < 20) {
            daysWithFewVisitors.push(i + 1)
         }
      }
      return daysWithFewVisitors
   }

   function getVisitorsByMinMax(visitors) {
      let minVisitors = Math.min(...visitors)
      let maxVisitors = Math.max(...visitors)
      let daysWithMinVisitors = []
      let daysWithMaxVisitors = []  

      for (let i = 0; i < visitors.length; i++) {
         if (visitors[i] === minVisitors) {
            daysWithMinVisitors.push(i + 1)
         }
         if (visitors[i] === maxVisitors) {
            daysWithMaxVisitors.push(i + 1)
         }
      }
      return [ daysWithMinVisitors, daysWithMaxVisitors ]
   }

   function getVisitorsByDayType(visitors) {
      let totalVisitorsWeekdays = 0
      let totalVisitorsWeekends = 0
      for (let i = 0; i < visitors.length; i++) {
         if (i < 5) {
            totalVisitorsWeekdays += visitors[i]
         } else {
            totalVisitorsWeekends += visitors[i]
         }
      }
      return [totalVisitorsWeekdays, totalVisitorsWeekends]
   }



    function displayResults(visitors) {
      const daysWithFewVisitors = getVisitorsByAmount(visitors)
      const [daysWithMinVisitors, daysWithMaxVisitors] = getVisitorsByMinMax(visitors)
      const [totalVisitorsWeekdays, totalVisitorsWeekends] = getVisitorsByDayType(visitors)
      
      document.write(`<h3>Номери днів з менш ніж 20 відвідувачами: ${daysWithFewVisitors}</h3>`)
      document.write(`<h3>Номери днів з мінімальною кількістю відвідувачів: ${daysWithMinVisitors}</h3>`)
      document.write(`<h3>Номери днів з максимальною кількістю відвідувачів: ${daysWithMaxVisitors}</h3>`)
      document.write(`<h3>Загальна кількість відвідувачів у робочі дні: ${totalVisitorsWeekdays}</h3>`)
      document.write(`<h3>Загальна кількість відвідувачів у вихідні: ${totalVisitorsWeekends}</h3>`)

      }
      
   displayResults(visitors)
}
