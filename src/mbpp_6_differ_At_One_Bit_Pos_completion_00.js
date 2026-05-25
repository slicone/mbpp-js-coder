//Write a jsthon function to check whether the two numbers differ at one bit position only or not.
function differ_At_One_Bit_Pos(a, b){

    var count = 0;
    while (a > 0 || b > 0){
        if ((a & 1) != (b & 1)){
            count++;
        }
        a >>= 1;
        b >>= 1;
    }
    return count == 1;
}