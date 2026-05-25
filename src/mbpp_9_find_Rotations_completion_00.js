//Write a jsthon function to find the minimum number of rotations (greater than 0) required to get the same string.
function find_Rotations(str){

    let len = str.length;
    for(let i=1;i<len;i++){
        if(str.substring(i,len)+str.substring(0,i)==str){
            return i;
        }
    }
    return -1;
}