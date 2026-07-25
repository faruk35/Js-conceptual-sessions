function discountedPrice (price, discount = 10) {
    return price - price * discount / 100; 

}

console.log(discountedPrice(400))