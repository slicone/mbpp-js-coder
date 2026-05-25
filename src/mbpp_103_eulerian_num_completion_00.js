//Write a function to find the Eulerian number a(n, m).
function eulerian_num(n, m){

    if(m > n){
        return 0;
    }
    else if(m === 0 || m === n){
        return 1;
    }
    else{
        return (n - m) * eulerian_num(n - 1, m - 1) + (m + 1) * eulerian_num(n - 1, m);
    }
}