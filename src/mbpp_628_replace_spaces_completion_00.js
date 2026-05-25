//Write a function to replace all spaces in the given string with '%20'.
function replace_spaces(string){

    let new_string = '';
    for(let i=0;i<string.length;i++){
        if(string[i] === ' '){
            new_string += '%20';
        }else{
            new_string += string[i];
        }
    }
    return new_string;
}