//Write a jsthon function to find the largest number that can be formed with the given array of digits.
function find_Max_Num(arr){

    arr.sort((a,b)=>b-a);
    let res = "";
    for(let i=0;i<arr.length;i++){
        res += arr[i];
    }
    return parseInt(res);
}