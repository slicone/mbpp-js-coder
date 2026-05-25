//Write a jsthon function which takes an array and returns an array with the same elements, but the k'th element removed.
function remove_kth_element(list1, L){

    var list2 = [];
    for(var i=0; i<L-1; i++){
        list2.push(list1[i]);
    }
    return list2;
}