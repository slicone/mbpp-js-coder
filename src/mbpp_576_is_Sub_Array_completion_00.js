//Write a jsthon function to check whether an array is subarray of another or not.
function is_Sub_Array(A, B){

    var len_A = A.length;
    var len_B = B.length;

    if(len_B > len_A){
        return false;
    }

    for(var i=0; i<len_A-len_B+1; i++){
        var flag = true;
        for(var j=0; j<len_B; j++){
            if(B[j] != A[i+j]){
                flag = false;
                break;
            }
        }
        if(flag == true){
            return true;
        }
    }
    return false;
}
var A = [1, 2, 3, 4, 5];
var B = [3, 4, 5];