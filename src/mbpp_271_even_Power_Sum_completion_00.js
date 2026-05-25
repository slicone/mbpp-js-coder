//Write a jsthon function that takes in an integer n and finds the sum of the first n even natural numbers that are raised to the fifth power.
function even_Power_Sum(n){

    var sum = 0;
    for(var i=1; i<=n; i++){
        var even_number = 2*i;
        var fifth_power = Math.pow(even_number,5);
        sum += fifth_power;
    }
    return sum;
}