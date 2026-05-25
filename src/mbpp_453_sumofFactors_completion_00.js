//Write a jsthon function to find the sum of even factors of a number.
function sumofFactors(n){

    var sum = 0;
    for(var i=1;i<=n;i++){
        if(n%i==0 && i%2==0){
            sum +=i;
        }
    }
    return sum;
}