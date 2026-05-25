//Write a function to count bidirectional array pairs.
function count_bidirectional(test_list){

    var count = 0;
    for(var i=0;i<test_list.length;i++){
        for(var j=i+1;j<test_list.length;j++){
            if(test_list[i][0] == test_list[j][1] && test_list[i][1] == test_list[j][0]){
                count++;
            }
        }
    }
    return count;
}

var test_list = [[1,2],[3,4],[5,6]];