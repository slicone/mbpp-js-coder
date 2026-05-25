//Write a function which takes two arrays of the same length and performs the element wise modulo.
function tuple_modulo(test_tup1, test_tup2){

    let result = [];
    for(let i=0; i<test_tup1.length; i++){
        result.push(test_tup1[i] % test_tup2[i]);
    }
    return result;
}
