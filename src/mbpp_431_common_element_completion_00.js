//Write a function that takes two arrays and returns true if they have at least one common element.
function common_element(list1, list2){

    for(let i = 0; i < list1.length; i++){
        for(let j = 0; j < list2.length; j++){
            if(list1[i] === list2[j]){
                return true;
            }
        }
    }
    return false;
}
