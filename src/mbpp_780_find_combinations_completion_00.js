//Write a function to find the combinations of sums with arrays in the given array array. https://www.geeksforgeeks.org/jsthon-combinations-of-sum-with-arrays-in-array-array/
function find_combinations(test_list){

    let result = [];
    for(let i=0;i<test_list.length;i++){
        if(typeof test_list[i] === 'number'){
            result.push([test_list[i]]);
        }else{
            let temp_result = find_combinations(test_list[i]);
            for(let j=0;j<temp_result.length;j++){
                temp_result[j].unshift(test_list[i]);
            }
            result = result.concat(temp_result);
        }
    }
    return result;
}
let test_list = [1,2,[3,4],5];