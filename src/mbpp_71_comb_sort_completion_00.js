//Write a function to sort an array of elements.
function comb_sort(nums){

    let gap = nums.length;
    let shrink_factor = 1.3;
    while(gap > 1){
        gap = Math.floor(gap/shrink_factor);
        for(let i=0;i<nums.length-gap;i++){
            if(nums[i] > nums[i+gap]){
                [nums[i],nums[i+gap]] = [nums[i+gap],nums[i]];
            }
        }
    }
    return nums;
}