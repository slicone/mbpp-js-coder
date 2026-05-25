//Write a jsthon function to remove duplicate numbers from a given number of arrays.
function two_unique_nums(nums){

    var unique = [];
    for(var i=0;i<nums.length;i++){
        if(unique.indexOf(nums[i]) === -1){
            unique.push(nums[i]);
        }
    }
    return unique;
}