 

    const btnconvert = document.querySelector("#btn")
    const currencyselect = document.querySelector(".Type-currency")

            function convertvalue() {
    const InputConvertValue = document.querySelector("#inputconvertcurrency").value
    const Currentytoconvert = document.querySelector(".currencytoconvert")
    const Currentyconvertedvalue = document.querySelector(".currencyconvertedvalue")
               
    const dolarday = 5.78
    const Euroday = 6.19
    const Libraday = 7.52
    const Francoday = 6.73
    const japaoday = 0.036
    const chinaday = 0.87

    if (currencyselect.value == "Dolar") {
        Currentyconvertedvalue.innerHTML = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD"}).format(InputConvertValue/dolarday)}

     if (currencyselect.value == "Euro") {
        Currentyconvertedvalue.innerHTML = new Intl.NumberFormat("de-DE", {
        style: "currency",
        currency: "EUR"}).format(InputConvertValue/Euroday)}

    if (currencyselect.value == "Libra") {
        Currentyconvertedvalue.innerHTML = new Intl.NumberFormat("en-GB", {
        style: "currency",
        currency: "GPB"}).format(InputConvertValue/Euroday)}

    if (currencyselect.value == "Franco") {
        Currentyconvertedvalue.innerHTML = new Intl.NumberFormat("de-CH", {
        style: "currency",
        currency: "CHF"}).format(InputConvertValue/Euroday)}

    if (currencyselect.value == "Japao") {
        Currentyconvertedvalue.innerHTML = new Intl.NumberFormat("ja-JP", {
        style: "currency",
        currency: "JPY"}).format(InputConvertValue/Euroday)}

    if (currencyselect.value == "China") {
        Currentyconvertedvalue.innerHTML = new Intl.NumberFormat("nz-CN", {
        style: "currency",
        currency: "CNY"}).format(InputConvertValue/Euroday)}

    Currentytoconvert.innerHTML = new Intl.NumberFormat("pt-BR", {
        style: "currency",
        currency: "BRL"}).format(InputConvertValue)

    }
   
            function chengecurrency() {
    const currencyName = document.getElementById("currency-name")
    const currencyimage = document.querySelector(".currency-img")
    
    if (currencyselect.value == "Dolar") {
        currencyName.innerHTML = "Dolar Americano"
        currencyimage.src = "./assets/estados-unidos (1) 1.png"
        currencyimage.style.width = "52px"}
    
    if (currencyselect.value == "Euro") {
        currencyName.innerHTML = "Euro"
        currencyimage.src = "./assets/euro.jpg"
        currencyimage.style.width = "52px"}

    if (currencyselect.value == "Libra") {
        currencyName.innerHTML = "Libra esterlina-Reino Unido"
        currencyimage.src = "./assets/reino unido.webp"
        currencyimage.style.width = "52px"}

    if (currencyselect.value == "Franco") {
        currencyName.innerHTML = "Franco Suíço"
        currencyimage.src = "./assets/franco.png"
        currencyimage.style.width = "52px"}

    if (currencyselect.value == "Japao") {
        currencyName.innerHTML = "Iene Japonês"
        currencyimage.src = "./assets/iene.webp"
        currencyimage.style.width = "52px"}

    if (currencyselect.value == "China") {
        currencyName.innerHTML = "Yuan Chinês"
        currencyimage.src = "./assets/yuan1.webp"
        currencyimage.style.width = "52px"}

        convertvalue()
    
    }   
    
    currencyselect.addEventListener("change", chengecurrency)
    btnconvert.addEventListener("click", convertvalue )