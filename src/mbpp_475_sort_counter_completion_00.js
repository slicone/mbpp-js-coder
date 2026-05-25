//Write a function to sort an object by value.
function sort_counter(dict1){

    var sorted_dict = Object.keys(dict1).sort(function(a,b){
        return dict1[b] - dict1[a];
    });
    var result = {};
    for(var i=0;i<sorted_dict.length;i++){
        result[sorted_dict[i]] = dict1[sorted_dict[i]];
    }
    return result;
}