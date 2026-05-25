//Write a function that counts the number of pairs of integers in an array that xor to an even number.
function find_even_pair(A){

    let count = 0;
    for(let i=0; i<A.length-1; i++){
        for(let j=i+1; j<A.length; j++){
            if((A[i]^A[j])%2==0){
                count++;
            }
        }
    }
    return count;
}