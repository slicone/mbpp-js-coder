//Write a function that checks if a strings contains 'z', except at the start and end of the word.
function text_match_wordz_middle(text){

    let regex = /[^z]z[^z]/g;
    return regex.test(text);
}