//Write a function to find the cumulative sum of all the values that are present in the given array of arrays.
function cummulative_sum(test_list){

    let result = [];
    for(let i=0;i<test_list.length;i++){
        let sum = 0;
        for(let j=0;j<test_list[i].length;j++){
            sum += test_list[i][j];
        }
        result.push(sum);
    }
    return result;
}
let test_list = [[1,2,3],[4,5,6],[7,8,9]];