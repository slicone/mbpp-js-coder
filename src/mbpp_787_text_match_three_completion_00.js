//Write a function that matches a string that has an a followed by three 'b'.
function text_match_three(text){

    var regex = /abbb/;
    return regex.test(text);
}
