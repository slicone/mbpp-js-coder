//Write a function to sort each subarray of strings in a given array of arrays.
function sort_sublists(input_list){

    for(let i=0;i<input_list.length;i++){
        input_list[i].sort();
    }
    return input_list;
}
let input_list = [["banana", "apple", "cherry"], ["dog", "cat", "elephant"], ["zebra", "giraffe", "hippo"]];