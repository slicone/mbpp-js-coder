//Write a function that takes base and power as arguments and calculate the sum of all digits of the base to the specified power.
function power_base_sum(base, power){

    let result = Math.pow(base,power);
    let sum = 0;
    while(result > 0){
        sum += result % 10;
        result = Math.floor(result / 10);
    }
    return sum;
}