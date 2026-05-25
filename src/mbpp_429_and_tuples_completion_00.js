//Write a function to extract the elementwise and arrays from the given two arrays.
function and_tuples(test_tup1, test_tup2){

    let result = [];
    for(let i=0; i<test_tup1.length; i++){
        result.push([test_tup1[i], test_tup2[i]]);
    }
    return result;
}
let test_tup1 = [1, 2, 3];
let test_tup2 = [4, 5, 6];