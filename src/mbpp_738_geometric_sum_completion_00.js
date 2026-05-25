//Write a function to calculate the geometric sum of n-1. https://www.w3resource.com/jsthon-exercises/data-structures-and-algorithms/jsthon-recursion-exercise-9.php
function geometric_sum(n){

    if (n == 0){
        return 1;
    }
    else{
        return (1 / Math.pow(2, n - 1)) + geometric_sum(n - 1);
    }
}
