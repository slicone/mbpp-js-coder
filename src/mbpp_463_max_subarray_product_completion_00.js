//Write a function to find the maximum product subarray of the given array.
function max_subarray_product(arr){

    let max = arr[0];
    let min = arr[0];
    let result = arr[0];

    for(let i=1;i<arr.length;i++){
        if(arr[i]<0){
            let temp = max;
            max = min;
            min = temp;
        }

        max = Math.max(arr[i],max*arr[i]);
        min = Math.min(arr[i],min*arr[i]);

        result = Math.max(result,max);
    }
    return result;
}
