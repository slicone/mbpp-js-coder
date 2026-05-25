//Write a jsthon function to find the number of divisors of a given integer.
function divisor(n){

    var count=0;
    for(var i=1;i<=n;i++){
        if(n%i==0){
            count++;
        }
    }
    return count;
}