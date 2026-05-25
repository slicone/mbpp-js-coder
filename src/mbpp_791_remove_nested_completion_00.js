//Write a function to remove arrays from the given array.
function remove_nested(test_tup){

    return test_tup.filter(function(item){
        if(Array.isArray(item)){
            return false;
        }
        else{
            return true;
        }
    });
}