//Write a function to find whether all the given arrays have equal length or not.
function get_equal(Input){

    let len = input.length;
    for(let i=0;i<len;i++){
        if(input[i].length !== len){
            return false;
        }
    }
    return true;
}
let input1 = [[1,2,3],[4,5,6],[7,8,9]];
let input2 = [[1,2,3],[4,5,6],[7,8,9,10]];