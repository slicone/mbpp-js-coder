//Write a jsthon function to split an array at the nth eelment and add the first part to the end.
function split_Arr(l, n){

    var arr = l.slice(0,n);
    var newArr = arr.concat(l.slice(n));
    return newArr;
}