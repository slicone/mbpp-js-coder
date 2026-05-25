//Write a function that takes in two arrays and performs mathematical division operation element-wise across the given arrays.
function division_elements(test_tup1, test_tup2){

    let result = [];
    for(let i=0; i<test_tup1.length; i++){
        if(test_tup2[i] != 0){
            result.push(test_tup1[i]/test_tup2[i]);
        }else{
            result.push("undefined");
        }
    }
    return result;
}

let test_tup1 = [4, 8, 16];
let test_tup2 = [2, 0, 4];
