//Write a function to merge three dictionaries into a single object.
function merge_dictionaries_three(dict1, dict2, dict3){

    return {...dict1, ...dict2, ...dict3};
}
let dict1 = {a: 1, b: 2};
let dict2 = {c: 3, d: 4};
let dict3 = {e: 5, f: 6};