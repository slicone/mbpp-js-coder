//Write a jsthon function that takes in an integer n and returns the sum of the squares of the first n odd natural numbers.
function square_Sum(n){

    var sum = 0;
    for(var i=1; i<=2*n-1; i+=2){
        sum += Math.pow(i,2);
    }
    return sum;
}