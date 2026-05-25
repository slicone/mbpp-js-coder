//Write a function to find the length of the longest palindromic subsequence in the given string.
function lps(str){

    let n = str.length;
    let dp = new Array(n).fill().map(() => new Array(n).fill(0));
    for(let i=n-1;i>=0;i--){
        for(let j=i;j<n;j++){
            if(i==j){
                dp[i][j] = 1;
            }else if(str[i]==str[j]){
                dp[i][j] = 2 + dp[i+1][j-1];
            }else{
                dp[i][j] = Math.max(dp[i+1][j],dp[i][j-1]);
            }
        }
    }
    return dp[0][n-1];
}