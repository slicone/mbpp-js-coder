//Write a function to sort an array of elements.
function pancake_sort(nums){

    for(let i = nums.length - 1; i > 0; i--){
        let maxIndex = findMaxIndex(nums, i);
        flip(nums, maxIndex + 1);
        flip(nums, i + 1);
    }
}
