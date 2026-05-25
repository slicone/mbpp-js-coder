//Write a function to pack consecutive duplicates of a given array elements into subarrays.
function pack_consecutive_duplicates(list1){

    var result = [];
    for(var i=0;i<list1.length;i++){
        if(i==0 || list1[i]!=list1[i-1]){
            result.push([list1[i]]);
        }else{
            result[result.length-1].push(list1[i]);
        }
    }
    return result;
}