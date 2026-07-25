let arrayofMubers = [1,3,4,3,2,5,5,3333,33]

function getAverageofnumbers (arr) {
    let sum = 0; 
    for (let i = 0 ; i <= arr.length - 1 ; i++) {
        sum += arr[i]
    }
    return sum / arr.length
}



console.log(getAverageofnumbers(arrayofMubers))