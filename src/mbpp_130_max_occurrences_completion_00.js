//Write a function to find the item with maximum frequency in a given array.
function max_occurrences(nums){

    let map = new Map();
    for(let i=0;i<nums.length;i++){
        if(map.has(nums[i])){
            map.set(nums[i],map.get(nums[i])+1);
        }
        else{
            map.set(nums[i],1);
        }
    }

    let max_freq = 0;
    let max_num = nums[0];
    for(let [key,value] of map){
        if(value > max_freq){
            max_freq = value;
            max_num = key;
        }
    }
    return max_num;
}