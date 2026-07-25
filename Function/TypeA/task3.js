function taxCalculation (price , tax = 5) {
    return price +=  price / 100 * tax ; 
}

console.log(taxCalculation(400) )