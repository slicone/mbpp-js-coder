//Write a function to remove all elements from a given array present in another array.
function remove_elements(list1, list2){

    for(let i=0; i<list1.length; i++){
        if(list2.includes(list1[i])){
            list1.splice(i, 1);
            i--;
        }
    }
    return list1;
}
let list1 = [1, 2, 3, 4, 5];
let list2 = [2, 4, 6];