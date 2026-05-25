//Write a function to remove uppercase substrings from a given string.
function remove_uppercase(str1){

    let result = "";
    for(let i=0;i<str1.length;i++){
        if(str1[i] === str1[i].toUpperCase()){
            continue;
        }
        else{
            result += str1[i];
        }
    }
    return result;
}