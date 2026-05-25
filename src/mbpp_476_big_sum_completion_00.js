//Write a jsthon function to find the sum of the largest and smallest value in a given array.
function big_sum(nums){

    return Math.max(...nums) + Math.min(...nums);
}