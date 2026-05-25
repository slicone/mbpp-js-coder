//Write a function to extract all the adjacent coordinates of the given coordinate array.
function get_coordinates(test_tup){

    let result = [];
    for(let i=0;i<test_tup.length-1;i++){
        result.push([test_tup[i],test_tup[i+1]]);
    }
    return result;
}
