//Write a jsthon function to find the number of numbers with an odd value when rotating a binary string the given number of times.
function odd_Equivalent(s, n){

    let count = 0;
    for(let i=0; i<n; i++){
        s = s.slice(1) + s.charAt(0);
        if(parseInt(s,2)%2 != 0){
            count++;
        }
    }
    return count;
}