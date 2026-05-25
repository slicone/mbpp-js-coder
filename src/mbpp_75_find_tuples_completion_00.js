//Write a function to find arrays which have all elements divisible by k from the given array of arrays.
function find_tuples(test_list, K){

    result = [];
    for(let i=0;i<test_list.length;i++){
        let flag = true;
        for(let j=0;j<test_list[i].length;j++){
            if(test_list[i][j]%K !== 0){
                flag = false;
                break;
            }
        }
        if(flag === true){
            result.push(test_list[i]);
        }
    }
    return result;
}
let test_list = [[12, 34, 56], [78, 90, 102], [11, 13, 15]];
let K = 2;