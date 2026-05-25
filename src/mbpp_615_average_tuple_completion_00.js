//Write a function which takes an arrays of arrays and returns the average value for each subarray as an array.
function average_tuple(nums){

    let sum = 0;
    nums.forEach(num => {
        sum += num;
    });
    return sum / nums.length;
}
