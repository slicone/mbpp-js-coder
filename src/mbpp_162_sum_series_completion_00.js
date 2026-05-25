//Write a function to calculate the sum (n - 2*i) from i=0 to n // 2, for instance n + (n-2) + (n-4)... (until n-x =< 0).
function sum_series(n){

    let sum = 0;
    for(let i = 0; i <= n/2; i++){
        sum += (n - 2 * i);
    }
    return sum;
}
