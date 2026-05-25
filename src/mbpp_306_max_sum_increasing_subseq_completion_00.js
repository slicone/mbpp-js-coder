//Write a function to find the maximum sum of increasing subsequence from prefix until ith index and also including a given kth element which is after i, i.e., k > i .
function max_sum_increasing_subseq(a, n, index, k){

    if(index == n){
        return 0;
    }
    let include = 0;
    if(k < n && a[k] > a[index]){
        include = a[index] + max_sum_increasing_subseq(a, n, k, k);
    }
    let exclude = max_sum_increasing_subseq(a, n, index+1, k);
    return Math.max(include, exclude);
}
let a = [1,2,3,4,5];
let n = a.length;
let index = 0;
let k = 2;