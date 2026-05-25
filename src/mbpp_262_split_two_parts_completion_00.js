//Write a function that takes in an array and an integer L and splits the given array into two parts where the length of the first part of the array is L, and returns the resulting arrays in an array.
function split_two_parts(list1, L){

    let result = [];
    for(let i=0; i<L; i++){
        result.push(list1[i]);
    }
    for(let j=L; j<list1.length; j++){
        result.push(list1[j]);
    }
    return result;
}