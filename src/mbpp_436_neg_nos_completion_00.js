//Write a jsthon function to return the negative numbers in an array.
function neg_nos(list1){

    var list2 = [];
    for(var i=0;i<list1.length;i++){
        if(list1[i]<0){
            list2.push(list1[i]);
        }
    }
    return list2;
}
var list1=[-5,-3,4,6];