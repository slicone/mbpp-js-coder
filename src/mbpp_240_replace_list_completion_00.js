//Write a function that takes in two arrays and replaces the last element of the first array with the elements of the second array.
function replace_list(list1, list2){

    list1[list1.length-1] = list2;
}

let arr1 = [1, 2, 3, 4];
let arr2 = [5, 6, 7];

replace_list(arr1, arr2);
