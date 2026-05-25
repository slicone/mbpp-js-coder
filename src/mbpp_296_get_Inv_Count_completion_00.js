//Write a jsthon function to count inversions in an array.
function get_Inv_Count(arr){

    var count = 0;
    for(var i=0;i<arr.length-1;i++){
        for(var j=i+1;j<arr.length;j++){
            if(arr[i]>arr[j]){
                count++;
            }
        }
    }
    return count;
}
var arr = [2,4,3,5];