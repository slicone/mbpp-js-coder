//Write a function to convert a snake case string to camel case string.
function snake_to_camel(word){

    return word.replace(/_([a-z])/g, function(match, letter){
        return letter.toUpperCase();
    });
}