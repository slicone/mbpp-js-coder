//Write a function to find numbers within a given range from startnum ti endnum where every number is divisible by every digit it contains. https://www.w3resource.com/jsthon-exercises/lambda/jsthon-lambda-exercise-24.php
function divisible_by_digits(startnum, endnum){

    return Array.from({length: endnum - startnum + 1}, (_, i) => startnum + i)
        .filter(num => num.toString().split('').every(digit => num % parseInt(digit) === 0));
}
