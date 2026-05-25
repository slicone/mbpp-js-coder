//Write a jsthon function to find the length of the longest word.
function len_log(list1){

    var max=0;
    for(var i=0;i<list1.length;i++){
        if(max<list1[i].length){
            max=list1[i].length;
        }
    }
    return max;
}
var list=["hello","world","javascript"];