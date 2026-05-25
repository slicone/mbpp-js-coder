//Write a function to find the longest common subsequence for the given three string sequence. https://www.geeksforgeeks.org/lcs-longest-common-subsequence-three-strings/
function lcs_of_three(X, Y, Z){

    let m = X.length;
    let n = Y.length;
    let o = Z.length;

    // Create a table to store lengths of LCSs
    let dp = new Array(m+1).fill(0);
    for(let i=0; i<=m; i++){
        dp[i] = new Array(n+1).fill(0);
    }

    // Fill the dp table
    for(let i=1; i<=m; i++){
        for(let j=1; j<=n; j++){
            if(X[i-1] == Y[j-1]){
                dp[i][j] = 1 + dp[i-1][j-1];
            } else {
                dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
            }
        }
    }

    // Fill the dp table again for the third string
    for(let i=1; i<=o; i++){
        for(let j=1; j<=n; j++){
            if(Y[j-1] == Z[i-1]){
                dp[i][j] = 1 + dp[i-1][j-1];
            } else {
                dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
            }
        }
    }

    // Fill the dp table again for the first and second strings
    for(let i=1; i<=m; i++){
        for(let j=1; j<=o; j++){
            if(X[i-1] == Z[j-1]){
                dp[i][j] = 1 + dp[i-1][j-1];
            } else {
                dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
            }
        }
    }

    return dp[m][n];
}
