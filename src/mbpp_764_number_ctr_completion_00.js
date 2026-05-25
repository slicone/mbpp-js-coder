//Write a jsthon function to count number of digits in a given string.
function number_ctr(str){

    var ctr = 0;
    for(var i=0;i<str.length;i++){
        if(str[i] >= '0' && str[i] <= '9'){
            ctr++;
        }
    }
    return ctr;
}