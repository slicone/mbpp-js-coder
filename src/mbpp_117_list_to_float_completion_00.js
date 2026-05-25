//Write a function to convert all possible convertible elements in an array of arrays to floats.
function list_to_float(test_list){

    return test_list.map(function(item){
        return item.map(function(subitem){
            return parseFloat(subitem);
        });
    });
}
