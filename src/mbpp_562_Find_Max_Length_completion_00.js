//Write a jsthon function to find the length of the longest subarrays.
function Find_Max_Length(lst){

    let max_length = 0;
    for(let i=0;i<lst.length;i++){
        let count = 1;
        for(let j=i+1;j<lst.length;j++){
            if(lst[i] == lst[j]){
                count++;
            }
            else{
                break;
            }
        }
        if(count > max_length){
            max_length = count;
        }
    }
    return max_length;
}
let lst = [2,3,4,5,6,7,8,9,10];