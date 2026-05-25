//Write a function to check if a string is present as a substring in a given array of string values.
function find_substring(str1, sub_str){

    for(let i=0; i<str1.length; i++){
        if(str1[i] === sub_str[0]){
            let j = 1;
            while(j < sub_str.length && str1[i+j] === sub_str[j]){
                j++;
            }
            if(j === sub_str.length){
                return true;
            }
        }
    }
    return false;
}
let str1 = "Hello world";
let sub_str = "world";