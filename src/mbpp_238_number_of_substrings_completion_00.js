//Write a jsthon function to count the number of non-empty substrings of a given string.
function number_of_substrings(str){

    var length = str.length;
    return (length * (length + 1)) / 2;
}