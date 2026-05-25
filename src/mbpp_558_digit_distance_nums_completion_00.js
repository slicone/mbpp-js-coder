//Write a jsthon function to find the sum of the per-digit difference between two integers.
function digit_distance_nums(n1, n2){

    var str1 = n1.toString();
    var str2 = n2.toString();
    var len1 = str1.length;
    var len2 = str2.length;

    if(len1 > len2){
        for(var i=0; i<len1-len2; i++){
            str2 = '0' + str2;
        }
    }else{
        for(var i=0; i<len2-len1; i++){
            str1 = '0' + str1;
        }
    }

    var sum = 0;
    for(var i=0; i<str1.length; i++){
        sum += Math.abs(parseInt(str1[i]) - parseInt(str2[i]));
    }
    return sum;
}
