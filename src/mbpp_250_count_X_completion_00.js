//Write a jsthon function that takes in an array and an element and counts the occcurences of the element in the array.
function count_X(tup, x){

    var count = 0;
    for(var i=0; i<tup.length; i++){
        if(tup[i] === x){
            count++;
        }
    }
    return count;
}
var tup = [1,2,3,4,5,6,7,8,9,10];