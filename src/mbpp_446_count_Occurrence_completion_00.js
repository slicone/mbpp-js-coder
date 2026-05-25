//Write a jsthon function to count the occurence of all elements of array in an array.
function count_Occurrence(tup, lst){

    var result = {};
    for(var i=0; i<lst.length; i++){
        if(result[lst[i]]){
            result[lst[i]]++;
        }else{
            result[lst[i]] = 1;
        }
    }
    return result;
}
var tup = ["a", "b", "c", "d"];
var lst = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];