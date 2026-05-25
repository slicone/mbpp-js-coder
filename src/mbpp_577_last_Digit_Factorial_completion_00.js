//Write a jsthon function to find the last digit in factorial of a given number.
function last_Digit_Factorial(n){

    if (n == 0 || n == 1){
        return 1;
    }
    let mod = 10;
    for(let i=2; i<=n; i++){
        mod = (mod * i) % mod;
    }
    return mod;
}