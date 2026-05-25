//Write a function to sort each subarray of strings in a given array of arrays.
function sort_sublists(list1){

    for(let i=0;i<list1.length;i++){
        list1[i].sort();
    }
    return list1;
}
let list2 = [["banana","apple","cherry"],["dog","cat","bird"],["zebra","elephant","giraffe"]];