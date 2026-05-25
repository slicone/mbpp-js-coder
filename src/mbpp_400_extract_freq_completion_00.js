//Write a function to extract the number of unique arrays in the given array.
function extract_freq(test_list){

    var count = 0;
    for(var i=0;i<test_list.length;i++){
        if(typeof test_list[i] === 'object'){
            count++;
        }
    }
    return count;
}
var test_list = [1,2,[3,4],[5,6],7];