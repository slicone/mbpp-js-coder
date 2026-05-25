//Write a jsthon function to find the highest power of 2 that is less than or equal to n.
function highest_Power_of_2(n){

    let i = 0;
    while(1){
        if(Math.pow(2,i) > n){
            return Math.pow(2,i-1);
        }
        i++;
    }
}