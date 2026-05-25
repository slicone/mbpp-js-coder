//Write a function to find the maximum product formed by multiplying numbers of an increasing subsequence of that array.
function max_product(arr){

    let n = arr.length;
    let dp = new Array(n).fill(1);
    for(let i=0;i<n;i++){
        for(let j=0;j<i;j++){
            if(arr[i]>arr[j] && dp[i]<dp[j]*arr[i]){
                dp[i]=dp[j]*arr[i];
            }
        }
    }
    return Math.max(...dp);
}