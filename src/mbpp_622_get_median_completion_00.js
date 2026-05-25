//Write a function to find the median of two sorted arrays of same size.
function get_median(arr1, arr2, n){

    let i = 0;
    let j = 0;
    let count = 0;
    let med = 0;

    while(count < (n+1)/2){
        if(i == n){
            med = arr2[j];
            break;
        }
        else if(j == n){
            med = arr1[i];
            break;
        }

        if(arr1[i] <= arr2[j]){
            med = arr1[i];
            i++;
        }
        else{
            med = arr2[j];
            j++;
        }
        count++;
    }
    return med;
}

let arr1 = [1,3,5,7];
let arr2 = [2,4,6,8];
