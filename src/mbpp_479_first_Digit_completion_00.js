//Write a jsthon function to find the first digit of a given number.
function first_Digit(n){

    while(n>=10){
        n=n/10;
    }
    return Math.floor(n);
}