/*
fahrenheit = celsius * (9/5) + 32
*/

const convertCtoF = (celsius) => {
    let fahrenheit = celsius * (9/5) + 32
    return fahrenheit
}

console.log("-".repeat(10) + " teste " + "-".repeat(10))

console.log(convertCtoF(0))
console.log(convertCtoF(-30))
console.log(convertCtoF(-10))
console.log(convertCtoF(0))
console.log(convertCtoF(20))
console.log(convertCtoF(30))