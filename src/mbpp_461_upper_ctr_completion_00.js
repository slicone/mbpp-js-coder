//Write a jsthon function to count the upper case characters in a given string.
function upper_ctr(str){

    var ctr=0;
    for(var i=0;i<str.length;i++){
        if(str[i]>='A' && str[i]<='Z'){
            ctr++;
        }
    }
    return ctr;
}