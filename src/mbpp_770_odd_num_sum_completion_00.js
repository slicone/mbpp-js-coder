//Write a jsthon function to find the sum of fourth power of first n odd natural numbers.
function odd_num_sum(n){

    var sum = 0;
    for(var i=1;i<=n;i++){
        sum += Math.pow(2*i-1,4);
    }
    return sum;
}