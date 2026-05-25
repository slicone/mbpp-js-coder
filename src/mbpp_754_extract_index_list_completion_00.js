//We say that an element is common for arrays l1, l2, l3 if it appears in all three arrays under the same index. Write a function to find common elements from three arrays. The function should return an array.
function extract_index_list(l1, l2, l3){

    let result = [];
    for(let i=0; i<l1.length; i++){
        if(l1[i] === l2[i] && l2[i] === l3[i]){
            result.push(i);
        }
    }
    return result;
}
let l1 = [1, 2, 3, 4, 5];
let l2 = [2, 3, 4, 5, 6];
let l3 = [3, 4, 5, 6, 7];