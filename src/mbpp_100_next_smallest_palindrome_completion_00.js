//Write a function to find the next smallest palindrome of a specified integer, returned as an integer.
function next_smallest_palindrome(num){

    let str = num.toString();
    let len = str.length;
    for(let i=len-1;i>=0;i--){
        if(str[i] != '9'){
            str[i]++;
            break;
        }
    }
    if(i<0){
        return parseInt(str);
    }
    for(let j=i+1;j<len;j++){
        str[j] = '0';
    }
    return parseInt(str);
}