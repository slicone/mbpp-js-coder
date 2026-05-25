//Write a function to create an array of N empty dictionaries.
function empty_list(length){

    let arr = [];
    for(let i=0;i<length;i++){
        arr.push({});
    }
    return arr;
}