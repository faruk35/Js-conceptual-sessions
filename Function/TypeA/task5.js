let arrayofMubers = [1,3,4,3,2,5,5,3333,33]
let sum = 0; 
function arraySum () {
    for ( let i of arrayofMubers) {
        sum += i
    }
    return sum;
}


console.log(arraySum(arrayofMubers))