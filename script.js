const idInput = document.getElementById("idInput");
const currensySelect = document.getElementById("currensySelect");
const currensySelect2 = document.getElementById("currensySelect2");
const idOutput = document.getElementById("idOutput");
const userInput = document.getElementById("userInput");
let rates = {};


function calculate(){
    let amount = parseFloat(idInput.value);
    if (isNaN(amount)){idOutput.value = "";return}
    if (currensySelect.value === '#' || currensySelect2.value === '#'){return}
    let rub_amount = amount / rates[String(currensySelect.value)];
    let fin_amount = rub_amount * rates[String(currensySelect2.value)]
    idOutput.value = fin_amount.toFixed(2) ;
    
}

idInput.addEventListener("input",calculate)
currensySelect.addEventListener("change",calculate)
currensySelect2.addEventListener("change",calculate)
idInput.addEventListener("input", function() {
    this.value = this.value.replace(/[^0-9.]/g, "");
    this.value = this.value.replace(/(\..*)\./g, "$1");
});



async function getRates() {
    const response = await fetch("https://www.cbr-xml-daily.ru/latest.js");
    const data = await response.json();
    
    // Сохраняем все курсы к рублю (сам рубль равен 1)
    rates = data.rates;
    rates.RUB = 1;
}
getRates();
