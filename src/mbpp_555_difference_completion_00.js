//Write a jsthon function to find the difference between the sum of cubes of the first n natural numbers and the sum of the first n natural numbers.
function difference(n){

    var sumOfCubes = 0;
    for(var i=1;i<=n;i++){
        sumOfCubes += Math.pow(i,3);
    }
    var sumOfNaturals = (n*(n+1))/2;
    return sumOfCubes - sumOfNaturals;
}