//Write a function to find perfect squares between two given numbers.
function perfect_squares(a, b){

    let count = 0;
    for(let i=a; i<=b; i++){
        if(Math.sqrt(i)%1==0){
            count++;
        }
    }
    return count;
}