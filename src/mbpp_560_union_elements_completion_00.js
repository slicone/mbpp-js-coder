//Write a function to find the union of the elements of two given arrays and output them in sorted order.
function union_elements(test_tup1, test_tup2){

    let result = [...test_tup1,...test_tup2];
    return result.sort((a,b) => a-b);
}