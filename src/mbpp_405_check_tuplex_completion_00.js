//Write a function to check whether an element exists within an array.
function check_tuplex(tuplex, tuple1){

    for(let i=0; i<tuplex.length; i++){
        if(tuple1 === tuplex[i]){
            return true;
        }
    }
    return false;
}
let tuplex = [1, 2, 3, 4, 5];
let tuple1 = 3;