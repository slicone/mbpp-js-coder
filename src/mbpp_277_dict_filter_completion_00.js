//Write a function that takes in an object and integer n and filters the object to only include entries with values greater than or equal to n.
function dict_filter(dict, n){

    var filtered_dict = {};
    for (var key in dict) {
        if (dict[key] >= n) {
            filtered_dict[key] = dict[key];
        }
    }
    return filtered_dict;
}
