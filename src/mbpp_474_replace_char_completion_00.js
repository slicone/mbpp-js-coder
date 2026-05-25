//Write a function to replace characters in a string.
function replace_char(str1, ch, newch){

    var str2 = "";
    for(var i=0; i<str1.length; i++){
        if(str1[i] == ch){
            str2 += newch;
        }
        else{
            str2 += str1[i];
        }
    }
    return str2;
}