//Write a function to find the maximum sum possible by using the given equation f(n) = max( (f(n/2) + f(n/3) + f(n/4) + f(n/5)), n).
function get_max_sum(n){

    if(n==1){
        return 0;
    }
    let dp = new Array(n+1);
    for(let i=0;i<=n;i++){
        dp[i] = -Infinity;
    }
    dp[1] = 0;
    for(let i=2;i<=n;i++){
        dp[i] = Math.max(dp[i/2]+dp[i/3]+dp[i/4]+dp[i/5],dp[i-1]);
    }
    return dp[n];
}