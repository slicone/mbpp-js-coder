//Write a jsthon function to check whether all the bits are unset in the given range or not.
function all_Bits_Set_In_The_Given_Range(n, l, r){

    for(let i=l;i<=r;i++){
        if((n & (1<<i)) != 0){
            return false;
        }
    }
    return true;
}