//Write a jsthon function to find element at a given index after number of rotations.
function find_Element(arr, ranges, rotations, index){

    let rotatedArray = arr.slice(rotations);
    rotatedArray.push(...arr.slice(0, rotations));
    return rotatedArray[index];
}
let array = [1, 2, 3, 4, 5];
let range = 2;
let rotations = 3;
let index = 2;
