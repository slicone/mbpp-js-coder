//Write function to find the sum of all items in the given object.
function return_sum(dict){

    var sum = 0;
    for(var key in dict){
        if(typeof dict[key] == 'number'){
            sum += dict[key];
        }
    }
    return sum;
}
