//Write a jsthon function to count minimum number of swaps required to convert one binary number represented as a string to another.
function min_Swaps(str1, str2){

    let count = 0;
    for(let i=0; i<str1.length; i++){
        if(str1[i] != str2[i]){
            count++;
        }
    }
    return count/2;
}