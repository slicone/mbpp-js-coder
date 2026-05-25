//Write a function that matches a string that has an a followed by one or more b's.
function text_match_one(text){

    var regex = /ab+/g;
    return regex.test(text);
}
