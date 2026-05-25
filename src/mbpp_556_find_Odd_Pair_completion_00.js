//Write a jsthon function to count the number of pairs whose xor value is odd.
function find_Odd_Pair(A, N){

    var count = 0;
    for(var i=0;i<N-1;i++){
        for(var j=i+1;j<N;j++){
            if((A[i]^A[j])%2 != 0){
                count++;
            }
        }
    }
    return count;
}
var A = [1,3,5];
var N = A.length;