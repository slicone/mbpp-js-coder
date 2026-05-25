//Write a function to search a string for a regex pattern. The function should return the matching subtring, a start index and an end index.
function find_literals(text, pattern){

    let result = text.match(pattern);
    if(result){
        return {
            match: result[0],
            start: result.index,
            end: result.index + result[0].length - 1
        };
    }
    return null;
}
