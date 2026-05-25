//Write a function to return an array of all pairs of consecutive items in a given array.
function pair_wise(l1){

    var l2 = [];
    for(var i=0;i<l1.length-1;i++){
        l2.push([l1[i],l1[i+1]]);
    }
    return l2;
}