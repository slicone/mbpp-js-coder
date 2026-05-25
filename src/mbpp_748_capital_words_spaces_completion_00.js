//Write a function to put spaces between words starting with capital letters in a given string.
function capital_words_spaces(str1){

    let result = '';
    for(let i=0;i<str1.length;i++){
        if(i==0 || str1[i-1]==' '){
            result += str1[i].toUpperCase();
        }else{
            result += str1[i];
        }
    }
    return result;
}