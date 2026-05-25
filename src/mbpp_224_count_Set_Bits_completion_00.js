//Write a jsthon function to count the number of set bits (binary digits with value 1) in a given number.
function count_Set_Bits(n){

    var count = 0;
    while(n > 0){
        if((n & 1) == 1){
            count++;
        }
        n >>= 1;
    }
    return count;
}