//Write a function to check whether an array contains the given subarray or not.
function is_sublist(l, s){

    for(let i=0; i<=l.length-s.length; i++){
        let flag = true;
        for(let j=0; j<s.length; j++){
            if(s[j] !== l[i+j]){
                flag = false;
                break;
            }
        }
        if(flag){
            return true;
        }
    }
    return false;
}