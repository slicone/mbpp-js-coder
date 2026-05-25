//Write a function to extract only the rear index element of each string in the given array.
function extract_rear(test_tuple){

    let result = [];
    for(let i=0;i<test_tuple.length;i++){
        result.push(test_tuple[i].charAt(test_tuple[i].length-1));
    }
    return result;
}
let test_tuple = ["hello", "world", "javascript"];