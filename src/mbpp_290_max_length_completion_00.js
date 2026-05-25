//Write a function to find the array of maximum length in an array of arrays.
function max_length(list1){

    let max = 0;
    for(let i=0;i<list1.length;i++){
        if(max < list1[i].length){
            max = list1[i].length;
        }
    }
    return max;
}
let list1 = [[1,2,3],[4,5,6,7],[8,9]];