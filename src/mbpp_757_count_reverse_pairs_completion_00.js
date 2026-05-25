//Write a function to count the pairs of reverse strings in the given string array. https://www.geeksforgeeks.org/jsthon-program-to-count-the-pairs-of-reverse-strings/
function count_reverse_pairs(test_list){

    var count = 0;
    for(var i=0;i<test_list.length;i++){
        for(var j=i+1;j<test_list.length;j++){
            if(test_list[i] == test_list[j].split('').reverse().join('')){
                count++;
            }
        }
    }
    return count;
}
var test_list = ["abc", "cba", "bac", "def", "fed"];