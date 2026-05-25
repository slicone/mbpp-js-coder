//Write a jsthon function to find the subarray having minimum length.
function Find_Min(lst){

    let min = Infinity;
    for(let i=0;i<lst.length;i++){
        for(let j=i;j<lst.length;j++){
            if(j-i+1 < min){
                min = j-i+1;
            }
        }
    }
    return min;
}