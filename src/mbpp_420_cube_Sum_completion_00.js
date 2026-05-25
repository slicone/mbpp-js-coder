//Write a jsthon function to find the cube sum of first n even natural numbers.
function cube_Sum(n){

    var sum = 0;
    for(var i=2;i<=n*2;i+=2){
        sum += Math.pow(i,3);
    }
    return sum;
}