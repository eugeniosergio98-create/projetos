 

    const btnconvert = document.querySelector("#btn")

            function convertvalue() {
    const InputConvertValue = document.querySelector("#inputconvertcurrency").value
    const Currentytoconvert = document.querySelector(".currencytoconvert")
    const Currentyconvertedvalue = document.querySelector(".currencyconvertedvalue")
            
    const dolarday = 5.78
    const Euroday =6.19

    const converteddolar = InputConvertValue/dolarday

    Currentytoconvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"}).format(InputConvertValue)

    Currentyconvertedvalue.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"}).format(converteddolar)

    console.log(converteddolar)

    }

    btnconvert.addEventListener("click", convertvalue )  

 /*          
const selectMoeda = document.querySelector(".Type-currency");

// Seleciona a opção "US$ Dolar americano"
selectMoeda.value = "Dolar";

// Ou seleciona a opção "€ Euro"
selectMoeda.value = "Euro";

selectMoeda.dispatchEvent(new Event("change"));

console.log(selectMoeda.value); // "Dolar" ou "Euro"*/
             





