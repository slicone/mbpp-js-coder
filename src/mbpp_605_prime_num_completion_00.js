//Write a function to check if the given integer is a prime number.
function prime_num(num){

    for(let i=2;i<=num/2;i++){
        if(num%i==0){
            return false;
        }
    }
    return true;
}