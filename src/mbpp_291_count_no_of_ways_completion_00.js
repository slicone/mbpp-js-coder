//Write a function to find out the number of ways of painting the fence such that at most 2 adjacent posts have the same color for the given fence with n posts and k colors.
function count_no_of_ways(n, k){

    if(n==0){
        return 0;
    }
    else if(n==1){
        return k;
    }
    else if(n==2){
        return k*k;
    }
    else{
        let prev_prev = k;
        let prev = k*k;
        let current;
        for(let i=3;i<=n;i++){
            current = (prev_prev + prev) * k;
            prev_prev = prev;
            prev = current;
        }
        return current;
    }
}