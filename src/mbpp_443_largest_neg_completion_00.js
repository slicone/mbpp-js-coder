//Write a jsthon function to find the largest negative number from the given array.
function largest_neg(list1){

    var max = -Infinity;
    for(var i=0;i<list1.length;i++){
        if(list1[i]<max && list1[i]>=0){
            max=list1[i];
        }
    }
    return max;
}
var list1=[-2,-4,-5,6,7];