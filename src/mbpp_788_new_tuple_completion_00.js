//Write a function to create a new array from the given string and array.
function new_tuple(test_list, test_str){

    let result = [];
    for(let i=0; i<test_list.length; i++){
        if(test_list[i] == test_str){
            result.push(i);
        }
    }
    return result;
}
let test_list = [1, 2, 3, 4, 5];
let test_str = '3';