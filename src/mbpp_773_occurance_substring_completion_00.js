//Write a function to find the occurrence and position of the substrings within a string. Return undefined if there is no match.
function occurance_substring(text, pattern){

    let result = [];
    for(let i=0; i<text.length; i++){
        if(text.substring(i,i+pattern.length) === pattern){
            result.push({position: i, count: 1});
        } else {
            for(let j=i+1; j<text.length; j++){
                if(text.substring(j,j+pattern.length) === pattern){
                    result.push({position: j, count: 2});
                }
            }
        }
    }
    return result;
}
