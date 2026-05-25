//Write a jsthon function to find the sum of common divisors of two given numbers.
function sum(a, b){

    var sum = 0;
    for(var i=1; i<=Math.min(a,b); i++){
        if(a%i==0 && b%i==0){
            sum += i;
        }
    }
    return sum;
}