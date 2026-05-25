//Write a jsthon function to find the sum of the product of consecutive binomial co-efficients.
function sum_Of_product(n){

    let sum = 0;
    for(let i=1;i<=n;i++){
        sum += Math.pow(2,i-1)*Math.pow(2,n-i);
    }
    return sum;
}