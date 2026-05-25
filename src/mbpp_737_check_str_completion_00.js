//Write a function to check whether the given string is starting with a vowel or not using regex.
function check_str(string){

    var regex = /^[aeiouAEIOU]/;
    if(regex.test(string)){
        return true;
    }
    else{
        return false;
    }
}