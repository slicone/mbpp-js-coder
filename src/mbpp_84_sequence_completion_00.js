//Write a function to find the nth number in the newman conway sequence.
function sequence(n){

    if (n === 0) return 0;
    if (n === 1 || n === 2) return 1;

    let arr = [0, 1, 1];
    for(let i = 3; i <= n; i++){
        arr[i] = arr[arr[i-1]] + arr[arr[i-2]];
    }
    return arr[n];
}
