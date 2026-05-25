//Write a function to check whether a given string is a decimal number with a precision of 2.
function is_decimal(num){

    return num.toString().match(/^-?\d+(\.\d{2})?$/);
}