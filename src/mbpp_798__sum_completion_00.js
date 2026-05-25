//Write a jsthon function to find the sum of an array.
function _sum(arr){

    var total = 0;
    for(var i=0;i<arr.length;i++){
        total += arr[i];
    }
    return total;
}