//Write a function to check whether the entered number is greater than the elements of the given array.
function check_greater(arr, number){

    for(let i = 0; i < arr.length; i++){
        if(number > arr[i]){
            return true;
        }
    }
    return false;
}
let arr = [1,2,3,4,5];
let number = 6;