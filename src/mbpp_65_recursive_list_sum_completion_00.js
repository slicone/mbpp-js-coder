//Write a function to flatten an array and sum all of its elements.
function recursive_list_sum(data_list){

    var total = 0;
    for(var i=0; i<data_list.length; i++){
        if(typeof data_list[i] === 'object'){
            total += recursive_list_sum(data_list[i]);
        }else{
            total += data_list[i];
        }
    }
    return total;
}
