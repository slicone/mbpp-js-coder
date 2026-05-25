//Write a jsthon function to remove odd numbers from a given array.
function remove_odd(l){

    var r = [];
    for(var i=0;i<l.length;i++){
        if(l[i]%2==0){
            r.push(l[i]);
        }
    }
    return r;
}
var l = [1,2,3,4,5];