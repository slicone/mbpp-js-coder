//Write a function to check if all the elements in array have same data type or not.
function check_type(test_tuple){

    var type = typeof test_tuple[0];
    for(var i=1;i<test_tuple.length;i++){
        if(typeof test_tuple[i] !== type){
            return false;
        }
    }
    return true;
}