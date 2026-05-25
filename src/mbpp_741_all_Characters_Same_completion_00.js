//Write a jsthon function to check whether all the characters are same or not.
function all_Characters_Same(s){

    var first_char = s.charAt(0);
    for(var i=1;i<s.length;i++){
        if(first_char != s.charAt(i)){
            return false;
        }
    }
    return true;
}