//Write a jsthon function to find a pair with highest product from a given array of integers.
function max_Product(arr){

    let max1 = -Infinity;
    let max2 = -Infinity;

    for(let i=0; i<arr.length; i++){
        if(arr[i] > max1){
            max2 = max1;
            max1 = arr[i];
        }
        else if(arr[i] > max2){
            max2 = arr[i];
        }
    }

    return max1 * max2;
}
