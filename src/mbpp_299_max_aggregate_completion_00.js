//Write a function to calculate the maximum aggregate from the array of arrays.
function max_aggregate(stdata){

    let max = 0;
    for(let i=0;i<stdata.length;i++){
        let sum = 0;
        for(let j=0;j<stdata[i].length;j++){
            sum += stdata[i][j];
        }
        if(sum > max){
            max = sum;
        }
    }
    return max;
}
let stdata = [[1,2,3],[4,5,6],[7,8,9]];