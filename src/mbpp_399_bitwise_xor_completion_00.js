//Write a function to perform the mathematical bitwise xor operation across the given arrays.
function bitwise_xor(test_tup1, test_tup2){

    let result = [];
    for(let i=0;i<test_tup1.length;i++){
        result.push(test_tup1[i]^test_tup2[i]);
    }
    return result;
}
let test_tup1 = [4, 6, 8];
let test_tup2 = [3, 5, 7];