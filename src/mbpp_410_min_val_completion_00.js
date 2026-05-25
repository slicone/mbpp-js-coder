//Write a function to find the minimum value in a given heterogeneous array.
function min_val(listval){
 
    var min = listval[0]; 
    for(var i=1; i<listval.length; i++){ 
        if(min > listval[i]){ 
            min = listval[i]; 
        } 
    } 
    return min; 
} 

var listval = [2, 'a', 3.5, 4, 'b']; 