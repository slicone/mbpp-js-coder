//Write a function that takes in a string and character, replaces blank spaces in the string with the character, and returns the string.
function replace_blank(str1, char){

    let str2 = "";
    for(let i=0; i<str1.length; i++){
        if(str1[i] === " ") {
            str2 += char;
        } else {
            str2 += str1[i];
        }
    }
    return str2;
}