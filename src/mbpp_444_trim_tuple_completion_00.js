//Write a function to trim each array by k in the given arrays.
function trim_tuple(test_list, K){

    return test_list.map(function(item){
        return item.slice(0,K);
    });
}