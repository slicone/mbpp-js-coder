//Write a jsthon function to check whether the given number can be represented as sum of non-zero powers of 2 or not.
function is_Sum_Of_Powers_Of_Two(n){

    if(n==0){
        return false;
    }
    while(n>0){
        if(n%2!=0){
            return false;
        }
        n=n/2;
    }
    return true;
}