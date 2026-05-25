//Write a function to find the maximum value in a given heterogeneous array.
function max_val(listval){

    var max = listval[0];
    for(var i=1;i<listval.length;i++){
        if(max < listval[i]){
            max = listval[i];
        }
    }
    return max;
}
var arr = [2,3,"hello",4.5,6];