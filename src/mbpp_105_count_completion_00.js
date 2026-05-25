//Write a jsthon function to count true booleans in the given array.
function count(lst){

    var count = 0;
    for(var i=0;i<lst.length;i++){
        if(lst[i] === true){
            count++;
        }
    }
    return count;
}