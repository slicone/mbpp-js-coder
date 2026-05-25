//Write a function to remove odd characters in a string.
function remove_odd(str1){

    let str2 = '';
    for(let i=0;i<str1.length;i++){
        if(i%2==0){
            str2+=str1[i];
        }
    }
    return str2;
}