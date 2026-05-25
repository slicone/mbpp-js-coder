//Write a function to count the number of occurrences of a number in a given array.
function frequency(a, x){

    var count = 0;
    for(var i=0; i<a.length; i++){
        if(a[i] == x){
            count++;
        }
    }
    return count;
}
var arr = [1,2,3,4,5,6,7,8,9,10];
var num = 5;