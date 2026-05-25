//Write a function to find number of arrays present in the given array.
function find_lists(Input){

    var count = 0;
    for(var i=0;i<Input.length;i++){
        if(typeof Input[i] === 'object'){
            count++;
        }
    }
    return count;
}