//Write a function to reverse each string in a given array of string values.
function reverse_string_list(stringlist){

    var reversed_list = [];
    for(var i=0;i<stringlist.length;i++){
        reversed_list.push(stringlist[i].split('').reverse().join(''));
    }
    return reversed_list;
}
var str_list = ["hello", "world", "javascript"];