//Write a function to interleave 3 arrays of the same length into a single flat array.
function interleave_lists(list1, list2, list3){

    let result = [];
    for(let i=0; i<list1.length; i++){
        result.push(list1[i], list2[i], list3[i]);
    }
    return result;
}
let list1 = [1, 2, 3];
let list2 = ['a', 'b', 'c'];
let list3 = [true, false, true];