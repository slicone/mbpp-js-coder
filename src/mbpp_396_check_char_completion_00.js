//Write a function to check whether the given string starts and ends with the same character or not.
function check_char(string){

    if(string.charAt(0) == string.charAt(string.length-1)){
        return true;
    }
    else{
        return false;
    }
}