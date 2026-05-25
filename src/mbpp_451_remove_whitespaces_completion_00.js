//Write a function to remove all whitespaces from the given string.
function remove_whitespaces(text1){

    let result = text1.replace(/\s/g, '');
    return result;
}
let text1 = "Hello World";