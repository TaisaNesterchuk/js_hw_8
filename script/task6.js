document.write('<h1>Задача 6</h1>')
document.write('<h2>Дано послідовність цін товарів та назв (у окремих масивах). Вивести на екран ті, які може собі дозволити користувач (кількість грошей задається).</h2>')
document.write('<hr>')

if (confirm('Почати тестування?')) {

   let productsPrices = [400, 80, 40, 30, 350, 160, 70, 80, 320]
   let productsTitles = ['cheese', 'juice', 'bread', 'milk', 'meat', 'fish', 'vegetables', 'fruits', 'sweets']
   let budget = parseFloat(prompt('Введіть ваш бюджет:'))


   function isValidBudget(budget) { 
      let affordableProducts = []  
      for (let i = 0; i < productsPrices.length; i++) {
         if (productsPrices[i] <= budget) {
            affordableProducts.push(productsTitles[i]+' - ' + productsPrices[i] + ' грн')
            budget -= productsPrices[i]
         }
      }
      return affordableProducts
   }

   function displayAffordableProducts(affordableProducts) {
      if (affordableProducts.length === 0) {
         document.write('<h3>На жаль, ви не можете собі дозволити жоден товар.</h3>')
         return
      } else {
         document.write('<h3>Товари, які ви можете собі дозволити:</h3>')
         document.write('<ul>')  
         for (let i = 0; i < affordableProducts.length; i++) {
         document.write('<li>' + affordableProducts[i] + '</li>')
         }
         document.write('</ul>')
      }
   }
   
   const affordableProducts = isValidBudget(budget)
   displayAffordableProducts(affordableProducts)
}


