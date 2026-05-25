//Write a function to compute the sum of digits of each number of a given array.
function sum_of_digits(nums){

    let result = [];
    for(let i=0;i<nums.length;i++){
        let sum = 0;
        while(nums[i] > 0){
            sum += nums[i]%10;
            nums[i] = Math.floor(nums[i]/10);
        }
        result.push(sum);
    }
    return result;
}