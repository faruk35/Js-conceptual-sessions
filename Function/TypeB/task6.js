function countVowels(name) {
    name = name.toLowerCase();
    let count = 0;
    const vowels = 'aeiou';
    
    for (let char of name) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    
    return count;
}

console.log(countVowels('Mahmuda Akther Shurovi'));