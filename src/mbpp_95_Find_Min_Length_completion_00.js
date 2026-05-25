//Write a jsthon function to find the length of the smallest array in an array of arrays.
function Find_Min_Length(lst){

    let min_length = lst[0].length;
    for(let i=1;i<lst.length;i++){
        if(min_length>lst[i].length){
            min_length = lst[i].length;
        }
    }
    return min_length;
}
let arr = [[1,2,3],[4,5],[6,7,8,9]];