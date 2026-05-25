//Write a function to replace whitespaces with an underscore and vice versa in a given string.
function replace_spaces(text){

    let result = '';
    for(let i=0;i<text.length;i++){
        if(text[i] === ' '){
            result += '_';
        }else{
            result += text[i];
        }
    }
    return result;
}