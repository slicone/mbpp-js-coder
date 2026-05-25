//Write a jsthon function to find the element of an array having maximum length.
function Find_Max(lst){

    let max = 0;
    for(let i=0;i<lst.length;i++){
        if(max < lst[i].length){
            max = lst[i].length;
        }
    }
    return max;
}
let arr = ["hello", "world", "javascript"];