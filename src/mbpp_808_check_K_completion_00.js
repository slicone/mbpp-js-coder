//Write a function to check if the given arrays contain the k or not.
function check_K(test_tup, K){

    for(let i=0; i<test_tup.length; i++){
        if(test_tup[i] == K){
            return true;
        }
    }
    return false;
}
let test_tup = [1, 2, 3, 4, 5];
let K = 3;