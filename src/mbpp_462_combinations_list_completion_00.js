//Write a function to find all possible combinations of the elements of a given array.
function combinations_list(list1){

    var result = [];
    for(var i=0;i<list1.length;i++){
        for(var j=i+1;j<list1.length;j++){
            result.push([list1[i],list1[j]]);
        }
    }
    return result;
}