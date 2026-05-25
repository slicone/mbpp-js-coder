//Write a function to check if the given array has any none value or not.
function check_none(test_tup){

    for(let i=0;i<test_tup.length;i++){
        if(test_tup[i]==null){
            return true;
        }
    }
    return false;
}
let test_tup=[1,2,null,4];