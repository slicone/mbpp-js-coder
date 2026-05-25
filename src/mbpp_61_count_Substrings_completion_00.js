//Write a jsthon function to count the number of substrings with the sum of digits equal to their length.
function count_Substrings(s){

    let n = s.length;
    let dp = new Array(n+1).fill(0);
    let ans = 0;
    for(let i=1;i<=n;i++){
        let sum = 0;
        for(let j=i;j>=1;j--){
            sum += parseInt(s[j-1]);
            if(sum == i){
                ans++;
            }
            dp[i] += dp[j-1];
        }
    }
    return ans;
}