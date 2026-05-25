//Write a function to flatten a given nested array structure.
function flatten_list(list1){

    var result = [];
    for(var i=0;i<list1.length;i++){
        if(Array.isArray(list1[i])){
            result = result.concat(flatten_list(list1[i]));
        }else{
            result.push(list1[i]);
        }
    }
    return result;
}