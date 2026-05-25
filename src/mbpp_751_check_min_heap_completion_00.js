//Write a function to check if the given array represents min heap or not. https://www.geeksforgeeks.org/how-to-check-if-a-given-array-represents-a-binary-heap/
function check_min_heap(arr){

    let n = arr.length;
    for(let i=0;i<n/2;i++){
        if(arr[i]>arr[2*i+1] || arr[i]>arr[2*i]){
            return false;
        }
    }
    return true;
}