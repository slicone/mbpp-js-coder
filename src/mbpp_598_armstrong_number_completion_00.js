//Write a function to check whether the given number is armstrong or not.
function armstrong_number(number){

    let sum = 0;
    let temp = number;

    while(temp > 0){
        let digit = temp % 10;
        sum += Math.pow(digit,3);
        temp = Math.floor(temp/10);
    }

    if(sum === number){
        return true;
    }
    else{
        return false;
    }
}
