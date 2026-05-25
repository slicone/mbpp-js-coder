//Write a jsthon function to find the character made by adding the ASCII value of all the characters of the given string modulo 26.
function get_Char(strr){

    var sum=0;
    for(var i=0;i<strr.length;i++){
        sum+=strr.charCodeAt(i);
    }
    return String.fromCharCode(sum%26+97);
}