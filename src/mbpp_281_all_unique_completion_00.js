//Write a jsthon function to check if the elements of a given array are unique or not.
function all_unique(test_list){

    var i, len = test_list.length;
    for (i=0; i<len; i++){
        for(j=i+1;j<len;j++){
            if(test_list[i] === test_list[j]){
                return false;
            }
        }
    }
    return true;
}