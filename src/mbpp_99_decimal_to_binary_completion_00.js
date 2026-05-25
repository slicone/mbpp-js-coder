//Write a function to convert the given decimal number to its binary equivalent, represented as a string with no leading zeros.
function decimal_to_binary(n){

    let result = "";
    while (n > 0) {
        result = n % 2 + result;
        n = Math.floor(n / 2);
    }
    return result;
}