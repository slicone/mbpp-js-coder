//Write a function to rotate a given array by specified number of items to the right direction. https://www.geeksforgeeks.org/jsthon-program-right-rotate-array-n/
function rotate_right(list, m){

    let temp = list.slice(-m);
    for(let i=0; i<m; i++){
        list[i] = list[i+m];
    }
    for(let i=0; i<temp.length; i++){
        list[list.length-i-1] = temp[i];
    }
}
let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];