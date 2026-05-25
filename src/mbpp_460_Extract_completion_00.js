//Write a jsthon function to get the first element of each subarray.
function Extract(lst){

    return lst.map(function(sub){
        return sub[0];
    });
}