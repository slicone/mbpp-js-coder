//Write a jsthon function to check whether the length of the word is odd or not.
function word_len(s){

    var len = s.length;
    if(len % 2 == 0){
        return "Even";
    }
    else{
        return "Odd";
    }
}