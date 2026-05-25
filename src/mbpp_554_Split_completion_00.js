//Write a jsthon function which takes an array of integers and only returns the odd ones.
function Split(list){

    var odd = list.filter(function(item){
        return item % 2 !== 0;
    });
    return odd;
}