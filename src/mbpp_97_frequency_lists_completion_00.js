//Write a function to find frequency of each element in a flattened array of arrays, returned in an object.
function frequency_lists(list1){

    var obj = {};
    for(var i=0;i<list1.length;i++){
        for(var j=0;j<list1[i].length;j++){
            if(obj[list1[i][j]]){
                obj[list1[i][j]]++;
            }else{
                obj[list1[i][j]]=1;
            }
        }
    }
    return obj;
}