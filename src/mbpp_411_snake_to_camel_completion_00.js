//Write a function to convert the given snake case string to camel case string.
function snake_to_camel(word){

    let result = '';
    for(let i=0;i<word.length;i++){
        if(word[i] === '_'){
            result += word[i+1].toUpperCase();
            i++;
        }else{
            result += word[i];
        }
    }
    return result;
}