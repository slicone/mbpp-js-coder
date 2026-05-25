//Write a jsthon function to get the difference between two arrays.
function Diff(li1, li2){

    var diff = [];
    for(var i=0; i<li1.length; i++){
        if(li2.indexOf(li1[i]) === -1){
            diff.push(li1[i]);
        }
    }
    for(var i=0; i<li2.length; i++){
        if(li1.indexOf(li2[i]) === -1){
            diff.push(li2[i]);
        }
    }
    return diff;
}