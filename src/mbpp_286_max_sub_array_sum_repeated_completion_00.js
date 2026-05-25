//Write a function to find the largest sum of a contiguous array in the modified array which is formed by repeating the given array k times.
function max_sub_array_sum_repeated(a, n, k){

    let max_sum = 0;
    for(let i=0;i<n;i++){
        max_sum += a[i];
    }
    let current_sum = 0;
    for(let i=0;i<k*n;i++){
        if(current_sum > 0){
            current_sum += a[i%n];
        }else{
            current_sum = a[i%n];
        }
        max_sum = Math.max(max_sum,current_sum);
    }
    return max_sum;
}
let a = [1,-2,3,-4,5];
let n = a.length;
let k = 2;