//Write a jsthon function to find the element that appears only once in a sorted array.
function search(arr){

    for(let i=0;i<arr.length-1;i++){
        if(arr[i]!==arr[i+1]){
            return arr[i];
        }
    }
}