//Write a function to toggle the case of all characters in a string.
function toggle_string(string){

    let result = '';
    for(let i=0; i<string.length; i++){
        if(string[i] >= 'a' && string[i] <= 'z'){
            result += string[i].toUpperCase();
        }else{
            result += string[i].toLowerCase();
        }
    }
    return result;
}