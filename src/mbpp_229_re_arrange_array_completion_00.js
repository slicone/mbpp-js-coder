//Write a function that takes in an array and an integer n, and re-arranges the first n elements of the given array so that all negative elements appear before positive ones, and where the relative order among negative and positive elements is preserved.
function re_arrange_array(arr, n){

    let left = 0;
    let right = n - 1;

    while(left < right){
        if(arr[left] > 0 && arr[right] < 0){
            [arr[left], arr[right]] = [arr[right], arr[left]];
            left++;
            right--;
        }
        else if(arr[left] > 0){
            right--;
        }
        else{
            left++;
        }
    }

    return arr;
}
