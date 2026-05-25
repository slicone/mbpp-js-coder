//Write a jsthon function to find the sum of non-repeated elements in a given array.
function find_sum(arr){

    var sum=0;
    for(var i=0;i<arr.length;i++){
        if(arr.indexOf(arr[i])===i){
            sum+=arr[i];
        }
    }
    return sum;
}