//Write a function to create the next bigger number by rearranging the digits of a given number.
function rearrange_bigger(n){

    let str = n.toString();
    for(let i=str.length-1;i>0;i--){
        if(str[i]>str[i-1]){
            let temp = str[i];
            str[i] = str[i-1];
            str[i-1] = temp;
            let left = str.slice(0,i);
            let right = str.slice(i,str.length);
            let sorted_right = right.split('').sort().join('');
            return parseInt(left+sorted_right);
        }
    }
    return -1;
}