//Write a function to find words that are longer than n characters from a given array of words.
function long_words(n, str){

    let result = [];
    for(let i=0; i<str.length; i++){
        if(str[i].length > n){
            result.push(str[i]);
        }
    }
    return result;
}