//Write a function to extract specified size of strings from a given array of string values.
function extract_string(str, l){

    var result = [];
    for(var i=0; i<str.length; i++){
        if(str[i].length == l){
            result.push(str[i]);
        }
    }
    return result;
}
var str = ["hello", "world", "javascript", "programming"];
var l = 5;