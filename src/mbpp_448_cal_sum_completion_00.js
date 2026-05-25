//Write a function to calculate the sum of perrin numbers.
function cal_sum(n){

    let arr = [3, 0, 2];
    for(let i=3; i<n; i++){
        arr[i] = arr[i-1] + arr[i-2] + arr[i-3];
    }
    return arr[n-1];
}