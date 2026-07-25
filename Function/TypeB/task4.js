let numbersOfArray = [34, 23, 18, 200, 34, 89, 230, 120, 48];


function getEvenNumbers (arr) {
    let everNumbers = []
    for (let i of arr) {
        if ( i % 2 === 0 ) {
            everNumbers.push(i)
        }
    }
    return everNumbers
}   



console.log(getEvenNumbers(numbersOfArray))