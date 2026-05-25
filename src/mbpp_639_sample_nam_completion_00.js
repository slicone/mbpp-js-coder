//Write a function to sum the length of the names of a given array of names after removing the names that start with a lowercase letter.
function sample_nam(sample_names){

    let result = 0;
    for(let i=0;i<sample_names.length;i++){
        if(sample_names[i][0] >= 'A' && sample_names[i][0] <= 'Z'){
            result += sample_names[i].length;
        }
    }
    return result;
}