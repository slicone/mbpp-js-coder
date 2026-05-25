//Write a function to remove lowercase substrings from a given string.
function remove_lowercase(str1){

    let str2 = "";
    for(let i=0;i<str1.length;i++){
        if(str1[i] >= 'A' && str1[i] <= 'Z'){
            str2 += str1[i];
        }
    }
    return str2;
}