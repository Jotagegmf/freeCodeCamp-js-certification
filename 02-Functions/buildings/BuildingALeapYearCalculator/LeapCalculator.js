/*
LEAP YEAR:
is a year that is divisible by 4
But not divisible by 100 
Except if is divisible by 400
*/

let year = 1900;

const isLeapYear = (year) => {
    let result
    if(year%100 === 0 && year%400 === 0){
        result = `${year} is a leap year.`
    }else if(year%4=== 0 && year%100 === 0){
        result = `${year} is not a leap year.`
    }else if(year%4=== 0){
        result = `${year} is a leap year.`
    }else{
        result = `${year} is not a leap year.`
    }
    return result
}

console.log(isLeapYear(year))