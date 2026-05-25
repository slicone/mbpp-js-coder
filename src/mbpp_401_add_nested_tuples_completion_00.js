//Write a function to perform index wise addition of array elements in the given two nested arrays.
function add_nested_tuples(test_tup1, test_tup2){

    let result = [];
    for(let i=0; i<test_tup1.length; i++){
        result.push([test_tup1[i][0]+test_tup2[i][0], test_tup1[i][1]+test_tup2[i][1]]);
    }
    return result;
}
let test_tup1 = [[1, 4], [3, 5]];
let test_tup2 = [[2, 6], [7, 8]];