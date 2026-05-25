//Given a square matrix of size N*N given as an array of arrays, where each cell is associated with a specific cost. A path is defined as a specific sequence of cells that starts from the top-left cell move only right or down and ends on bottom right cell. We want to find a path with the maximum average over all existing paths. Average is computed as total cost divided by the number of cells visited in the path.
function maxAverageOfPath(cost){

    let n = cost.length;
    let dp = new Array(n).fill(0).map(() => new Array(n).fill(0));
    for(let i=0;i<n;i++){
        for(let j=0;j<n;j++){
            if(i==0 && j==0){
                dp[i][j] = cost[0][0];
            }else if(i==0){
                dp[i][j] = dp[i][j-1] + cost[i][j];
            }else if(j==0){
                dp[i][j] = dp[i-1][j] + cost[i][j];
            }else{
                dp[i][j] = Math.max(dp[i-1][j],dp[i][j-1]) + cost[i][j];
            }
        }
    }
    return dp[n-1][n-1]/(n*n);
}