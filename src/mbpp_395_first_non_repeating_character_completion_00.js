//Write a jsthon function to find the first non-repeated character in a given string.
function first_non_repeating_character(str1){

    var char_count = {};
    for(var i=0; i<str1.length; i++){
        if(char_count[str1[i]]){
            char_count[str1[i]]++;
        }
        else{
            char_count[str1[i]]=1;
        }
    }
    for(var i=0; i<str1.length; i++){
        if(char_count[str1[i]]==1){
            return str1[i];
        }
    }
    return null;
}