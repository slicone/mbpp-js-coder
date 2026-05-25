//Write a jsthon function to count the number of rotations required to generate a sorted array. https://www.geeksforgeeks.org/count-of-rotations-required-to-generate-a-sorted-array/
function count_rotation(arr){

    let start = 0;
    let end = arr.length - 1;

    while(start <= end){
        if(arr[start] <= arr[end]){
            return start;
        }
        let mid = Math.floor((start + end) / 2);
        let next = (mid + 1) % arr.length;
        let prev = (mid + arr.length - 1) % arr.length;

        if(arr[mid] <= arr[next] && arr[mid] <= arr[prev]){
            return mid;
        }

        else if(arr[mid] >= arr[start]){
            start = mid + 1;
        }

        else{
            end = mid - 1;
        }
    }
}
