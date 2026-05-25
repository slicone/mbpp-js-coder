//Write a function to check if given array contains no duplicates.
function check_distinct(test_tup){

    var unique = new Set(test_tup);
    return unique.size === test_tup.length;
}