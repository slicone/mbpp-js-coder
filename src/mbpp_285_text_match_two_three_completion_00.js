//Write a function that checks whether a string contains the 'a' character followed by two or three 'b' characters.
function text_match_two_three(text){

    if (text.includes('abbb') || text.includes('aabbb')) {
        return true;
    } else {
        return false;
    }
}