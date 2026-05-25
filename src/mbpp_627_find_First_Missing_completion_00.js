//Write a jsthon function to find the smallest missing number from a sorted array of natural numbers.
function find_First_Missing(array){

    var start = 0;
    var end = array.length - 1;

    while(start <= end){
        var mid = Math.floor((start + end) / 2);

        if(array[mid] == mid + 1){
            start = mid + 1;
        }else{
            end = mid - 1;
        }
    }

    return start + 1;
}
