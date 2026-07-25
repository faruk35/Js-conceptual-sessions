function findBiggestNumbers (a, b, c) {
    if ( a > b) {
        if (a > c) {
            return a + " Is Greater Number"
        }else{
            return c + " is Greater Nubmer"
        }
    }else if (b > c ){
        return b + "greater number"
    }else{
        return c + " is greater Number"
    }
}

console.log(findBiggestNumbers(20, 30, 40))