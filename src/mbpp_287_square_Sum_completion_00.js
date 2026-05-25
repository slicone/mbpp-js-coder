//Write a jsthon function takes in an integer n and returns the sum of squares of first n even natural numbers.
function square_Sum(n){

    let sum = 0;
    for(let i=1;i<=n;i++){
        sum += (2*i)*(2*i);
    }
    return sum;
}