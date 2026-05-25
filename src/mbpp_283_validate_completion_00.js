//Write a jsthon function takes in an integer and check whether the frequency of each digit in the integer is less than or equal to the digit itself.
function validate(n){

    var str = n.toString();
    for(var i=0;i<str.length;i++){
        if(str[i] > (i+1)){
            return false;
        }
    }
    return true;
}