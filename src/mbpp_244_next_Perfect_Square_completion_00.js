//Write a jsthon function to find the next perfect square greater than a given number.
function next_Perfect_Square(N){

    var sqrt = Math.sqrt(N);
    if(sqrt === parseInt(sqrt)){
        return (sqrt + 1) * (sqrt + 1);
    }
    else{
        return -1;
    }
}