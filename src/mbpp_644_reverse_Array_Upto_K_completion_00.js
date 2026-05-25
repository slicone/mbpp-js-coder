//Write a jsthon function to reverse an array upto a given position.
function reverse_Array_Upto_K(input, k){

    var reversed = [];
    for(var i=k-1; i>=0; i--){
        reversed.push(input[i]);
    }
    return reversed;
}
var input = [1, 2, 3, 4, 5];
var k = 3;