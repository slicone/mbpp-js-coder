//Write a jsthon function that takes in a non-negative number and returns the number of prime numbers less than the given non-negative number.
function count_Primes_nums(n){

    var count = 0;
    for(var i=2;i<n;i++){
        if(isPrime(i)){
            count++;
        }
    }
    return count;
}