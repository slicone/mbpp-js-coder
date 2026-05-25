//Write a function to count number items that are identical in the same position of three given arrays.
function count_samepair(list1, list2, list3){

    let count = 0;
    for(let i=0; i<list1.length; i++){
        if(list1[i] === list2[i] && list1[i] === list3[i]){
            count++;
        }
    }
    return count;
}
let list1 = [1, 2, 3];
let list2 = [1, 4, 3];
let list3 = [1, 2, 3];