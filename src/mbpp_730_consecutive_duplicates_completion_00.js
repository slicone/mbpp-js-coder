//Write a function to remove consecutive duplicates of a given array.
function consecutive_duplicates(nums){

    let result = [];
    for(let i=0;i<nums.length;i++){
        if(result[result.length-1] !== nums[i]){
            result.push(nums[i]);
        }
    }
    return result;
}