//Write a jsthon function to find the last position of an element in a sorted array.
function last(arr, x){

    let start = 0;
    let end = arr.length - 1;

    while(start <= end){
        let mid = Math.floor((start + end) / 2);

        if(x < arr[mid]){
            end = mid - 1;
        }else if(x > arr[mid]){
            start = mid + 1;
        }else{
            if(mid == arr.length - 1 || arr[mid] != arr[mid+1]){
                return mid;
            }
            start = mid + 1;
        }
    }

    return -1;
}

let arr = [1, 3, 5, 7, 9, 11];