//Write a function to find the index of the first occurrence of a given number in a sorted array.
function find_first_occurrence(A, x){

    let low = 0;
    let high = A.length - 1;

    while(low <= high){
        let mid = Math.floor((low + high) / 2);

        if(A[mid] == x && (mid == 0 || A[mid-1] < x)){
            return mid;
        }
        else if(A[mid] < x){
            low = mid + 1;
        }
        else{
            high = mid - 1;
        }
    }

    return -1;
}

let A = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let x = 5;