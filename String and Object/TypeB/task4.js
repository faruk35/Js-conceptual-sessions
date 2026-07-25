let name = "Mahmuda Akther Shurovi";

let reversedName = ''

for ( let i = 0 ; i <= name.length - 1; i++ ) {
    console.log(name[i])
    reversedName = name[i] + reversedName;
}

console.log(reversedName)