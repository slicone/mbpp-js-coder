//Write a function to sort the given array.
function heap_sort(iterable){

    let len = iterable.length;
    for(let i=0;i<len/2;i++){
        heapify(iterable,len,i);
    }
    for(let i=len-1;i>0;i--){
        swap(iterable,0,i);
        heapify(iterable,i,0);
    }
    return iterable;
}