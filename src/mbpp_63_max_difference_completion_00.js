//Write a function to find the maximum difference between available pairs in the given array array.
function max_difference(test_list){

    let max_diff = 0;
    for(let i=0;i<test_list.length-1;i++){
        if(max_diff < test_list[i+1] - test_list[i]){
            max_diff = test_list[i+1] - test_list[i];
        }
    }
    return max_diff;
}