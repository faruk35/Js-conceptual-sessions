let student = {
    name : "Mahmuda Akther Shorovi",
    age : 24,
    grade : "A+",
    address : {
        village : 'Krishnorampur', 
        thana : 'Binnagori',
        District : 'Dinajpur'
    }
}

for ( let her in student) {
    console.log('The key is ', her, 'and it is value is', student[her])
}