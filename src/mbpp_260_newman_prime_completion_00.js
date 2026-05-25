//Write a function to find the nth newman–shanks–williams prime number.
function newman_prime(n){

    let count = 0;
    let num = 2;
    while(count < n){
        if(newman(num) === true){
            count++;
        }
        num++;
    }
    return num - 1;
}
