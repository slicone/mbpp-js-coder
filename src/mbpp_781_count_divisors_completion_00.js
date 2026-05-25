//Write a jsthon function to check whether the count of divisors is even. https://www.w3resource.com/jsthon-exercises/basic/jsthon-basic-1-exercise-24.php
function count_divisors(n){

    var count = 0;
    for(var i=1; i<=n; i++){
        if(n%i==0){
            count++;
        }
    }
    return count;
}

var n = 15;