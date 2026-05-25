//Write a jsthon function which takes an array of integers and counts the number of possible unordered pairs where both elements are unequal.
function count_Pairs(arr, n){

    var count = 0;
    for(var i=0; i<n-1; i++){
        for(var j=i+1; j<n; j++){
            if(arr[i] != arr[j]){
                count++;
            }
        }
    }
    return count;
}
var arr = [1,2,3,4];
var n = arr.length;