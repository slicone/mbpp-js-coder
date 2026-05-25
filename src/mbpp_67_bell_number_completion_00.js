//Write a function to find the number of ways to partition a set of Bell numbers.
function bell_number(n){

    let dp = new Array(n+1).fill(0);
    dp[0] = 1;
    for(let i=1;i<=n;i++){
        for(let j=i;j>=1;j--){
            dp[i] += dp[j-1];
        }
    }
    return dp[n];
}