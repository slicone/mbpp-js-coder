//Given an array of arrays, write a function that returns the first value of the array with the smallest second value.
function index_minimum(test_list){

    var min = test_list[0][1];
    var index = 0;
    for(var i=0; i<test_list.length; i++){
        if(min > test_list[i][1]){
            min = test_list[i][1];
            index = i;
        }
    }
    return index;
}
