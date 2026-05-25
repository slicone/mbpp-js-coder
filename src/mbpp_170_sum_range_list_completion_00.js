//Write a function to find the sum of numbers in an array within a range specified by two indices.
function sum_range_list(list1, m, n){

    let sum = 0;
    for(let i=m;i<=n;i++){
        sum += list1[i];
    }
    return sum;
}

let list1 = [2,3,4,5,6,7,8,9,10];