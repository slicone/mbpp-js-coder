//Write a function to check if each element of second array is smaller than its corresponding element in the first array.
function check_smaller(test_tup1, test_tup2){

    let result = [];
    for(let i=0; i<test_tup1.length; i++){
        if(test_tup1[i] < test_tup2[i]){
            result.push(true);
        }else{
            result.push(false);
        }
    }
    return result;
}
let test_tup1 = [3, 5, 7];
let test_tup2 = [4, 6, 8];