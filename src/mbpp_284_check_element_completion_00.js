//Write a function that takes in an array and element and checks whether all items in the array are equal to the given element.
function check_element(list, element){

    for(let i=0; i<list.length; i++){
        if(list[i] !== element){
            return false;
        }
    }
    return true;
}
let list = [1, 2, 3, 4, 5];
let element = 1;