//Write a jsthon function to count the number of arrays in a given number of arrays.
function count_list(input_list){

    var count = 0;
    for(var i=0;i<input_list.length;i++){
        if(Array.isArray(input_list[i])){
            count++;
        }
    }
    return count;
}