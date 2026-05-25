//Write a jsthon function to find nth bell number.
function bell_Number(n){

    var b = [0,1];
    for(var i=2;i<=n;i++){
        b[i] = 0;
        for(var j=0;j<i;j++){
            b[i] += b[j]*b[i-j-1];
        }
    }
    return b[n];
}