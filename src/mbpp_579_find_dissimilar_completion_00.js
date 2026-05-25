//Write a function to find the dissimilar elements in the given two arrays.
function find_dissimilar(test_tup1, test_tup2){

    let result = [];
    for(let i=0; i<test_tup1.length; i++){
        if(!test_tup2.includes(test_tup1[i])){
            result.push(test_tup1[i]);
        }
    }
    return result;
}
let test_tup1 = [1, 2, 3, 4];
let test_tup2 = [5, 6, 7, 8];