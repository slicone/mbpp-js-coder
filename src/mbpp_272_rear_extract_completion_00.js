//Write a function that takes in an array of arrays and returns an array containing the rear element of each array.
function rear_extract(test_list){

    let result = [];
    for(let i=0; i<test_list.length; i++){
        result.push(test_list[i][test_list[i].length-1]);
    }
    return result;
}
