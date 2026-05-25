//Write a function to check if the given number is woodball or not.
function is_woodall(x){

    var sum = 0;
    while(x > 0){
        sum += x % 10;
        x = Math.floor(x / 10);
    }
    return sum == 9 ? true : false;
}