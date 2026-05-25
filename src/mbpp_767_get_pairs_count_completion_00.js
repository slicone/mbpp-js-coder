//Write a jsthon function to count the number of pairs whose sum is equal to ‘sum’. The funtion gets as input an array of numbers and the sum,
function get_pairs_count(arr, sum){

    let count = 0;
    for(let i=0; i<arr.length-1; i++){
        for(let j=i+1; j<arr.length; j++){
            if(arr[i] + arr[j] == sum){
                count++;
            }
        }
    }
    return count;
}
let arr = [2, 4, 6, 8, 10];
let sum = 12;