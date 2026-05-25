//Write a jsthon function to remove the characters which have odd index values of a given string.
function odd_values_string(str){

    var result = "";
    for(var i=0;i<str.length;i++){
        if(i%2==0){
            result += str[i];
        }
    }
    return result;
}