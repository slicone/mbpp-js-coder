//Write a jsthon function to find the sum of all odd length subarrays. https://www.geeksforgeeks.org/sum-of-all-odd-length-subarrays/
function odd_length_sum(arr){

    let n = arr.length;
    let sum = 0;

    for(let i=0; i<n; i++){
        if((i+1)%2 != 0){
            let left = i-1;
            let right = i+1;
            while(left>=0 && right<n){
                sum += arr[left]*arr[right];
                left--;
                right++;
            }
        }
    }

    return sum;
}
