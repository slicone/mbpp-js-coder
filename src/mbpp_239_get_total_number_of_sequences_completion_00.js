//Write a function that takes in positive integers m and n and finds the number of possible sequences of length n, such that each element is a positive integer and is greater than or equal to twice the previous element but less than or equal to m.
function get_total_number_of_sequences(m, n){

    let dp = new Array(n+1).fill(0);
    for(let i=1;i<=n;i++){
        for(let j=i;j<=m;j++){
            if(j>=2*i){
                dp[i] += dp[j-2*i];
            }
        }
    }
    return dp[n];
}