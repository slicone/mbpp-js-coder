//Write a jsthon function to check whether the given array contains consecutive numbers or not.
function check_Consecutive(l){

    var n = l.length;
    for(var i=0;i<n-1;i++){
        if(Math.abs(l[i]-l[i+1]) != 1){
            return false;
        }
    }
    return true;
}