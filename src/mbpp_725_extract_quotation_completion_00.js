//Write a function to extract values between quotation marks " " of the given string.
function extract_quotation(text1){

    let result = text1.match(/"([^"]*)"/g);
    return result;
}