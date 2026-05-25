//Write a jsthon function that returns the number of integer elements in a given array.
function count_integer(list1){

    var count = 0;
    for(var i=0;i<list1.length;i++){
        if(typeof list1[i] === "number"){
            count++;
        }
    }
    return count;
}