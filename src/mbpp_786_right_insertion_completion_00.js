//Write a function to locate the right insertion point for a specified value in sorted order.
function right_insertion(a, x){

    let low = 0;
    let high = a.length - 1;

    while(low <= high){
        let mid = Math.floor((low + high) / 2);

        if(x > a[mid]){
            low = mid + 1;
        }else{
            high = mid - 1;
        }
    }

    return low;
}

let arr = [1, 3, 5, 7];
let x = 4;
