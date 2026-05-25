//Write a function to extract values between quotation marks from a string.
function extract_values(text){

    let result = [];
    let start = 0;
    while(start < text.length){
        if(text[start] === '"'){
            let end = start + 1;
            while(end < text.length && text[end] !== '"'){
                end++;
            }
            result.push(text.substring(start + 1, end));
            start = end + 1;
        } else {
            start++;
        }
    }
    return result;
}