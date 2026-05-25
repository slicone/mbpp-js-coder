//Write a jsthon function to find the minimum difference between any two elements in a given array. https://www.geeksforgeeks.org/find-minimum-difference-pair/
function find_min_diff(arr, n){

    arr.sort(function(a,b){
        return a-b;
    });
    var min_diff = Number.MAX_VALUE;
    for(var i=0;i<n-1;i++){
        if(arr[i+1]-arr[i]<min_diff){
            min_diff = arr[i+1]-arr[i];
        }
    }
    return min_diff;
}
var arr = [34, 25, 42, 32, 51, 12];
var n = arr.length;