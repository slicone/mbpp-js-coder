//Write a function to sort a given array of strings of numbers numerically. https://www.geeksforgeeks.org/jsthon-sort-numeric-strings-in-a-array/
function sort_numeric_strings(nums_str){

    return nums_str.sort(function(a,b){
        return parseInt(a) - parseInt(b);
    });
}
