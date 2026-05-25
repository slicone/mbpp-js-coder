//Write a jsthon function to interchange the first and last elements in an array.
function swap_List(newList){

    var temp = newList[0];
    newList[0] = newList[newList.length - 1];
    newList[newList.length - 1] = temp;
    return newList;
}