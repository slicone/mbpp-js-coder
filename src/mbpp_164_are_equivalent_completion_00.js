//Write a function to determine if the sum of the divisors of two integers are the same.
function are_equivalent(num1, num2){

    let sum1 = 0;
    for(let i=1; i<=num1; i++){
        if(num1%i === 0){
            sum1 += i;
        }
    }

    let sum2 = 0;
    for(let i=1; i<=num2; i++){
        if(num2%i === 0){
            sum2 += i;
        }
    }

    return sum1 === sum2;
}
