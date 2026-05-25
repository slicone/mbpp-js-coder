//Write a function to convert array string to integer array.
function tuple_str_int(test_str){
 
    return test_str.split(',').map(Number); 
} 

let test_str = "1,2,3,4,5"; 