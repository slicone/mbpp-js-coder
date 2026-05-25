//Write a function that takes an array and finds the maximum sum of a bitonic subsequence for the given array, where a sequence is bitonic if it is first increasing and then decreasing.
function max_sum(arr){

    let n = arr.length;
    let dp1 = new Array(n).fill(0);
    let dp2 = new Array(n).fill(0);

    // Calculate the maximum sum of increasing subsequence ending at each index
    for(let i=0; i<n; i++){
        for(let j=i+1; j<n; j++){
            if(arr[i] < arr[j]){
                dp1[i] = Math.max(dp1[i], dp1[j]+arr[i]);
            }
        }
    }

    // Calculate the maximum sum of decreasing subsequence starting at each index
    for(let i=n-1; i>=0; i--){
        for(let j=i-1; j>=0; j--){
            if(arr[i] > arr[j]){
                dp2[i] = Math.max(dp2[i], dp2[j]+arr[i]);
            }
        }
    }

    // Find the maximum sum of bitonic subsequence
    let maxSum = 0;
    for(let i=0; i<n; i++){
        maxSum = Math.max(maxSum, dp1[i]+dp2[i]-arr[i]);
    }

    return maxSum;
}
