//Write a function to maximize the given two arrays.
function maximize_elements(test_tup1, test_tup2){

    let max_arr = [];
    for(let i=0; i<test_tup1.length; i++){
        if(test_tup1[i] > test_tup2[i]){
            max_arr.push(test_tup1[i]);
        }
        else{
            max_arr.push(test_tup2[i]);
        }
    }
    return max_arr;
}
let test_tup1 = [4, 5, 6];
let test_tup2 = [3, 7, 8];