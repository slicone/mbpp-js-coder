//Write a function to check whether the given number is undulating or not.
function is_undulating(n){

    let str = n.toString();
    for(let i=0;i<str.length-1;i++){
        if(str[i]!=str[i+1]){
            return false;
        }
    }
    return true;
}