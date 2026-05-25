//Write a function to find the maximum difference between the number of 0s and number of 1s in any sub-string of the given binary string.
function find_length(string){

    let max=0;
    let count=0;
    for(let i=0;i<string.length;i++){
        if(string[i]=='0'){
            count++;
        }
        else{
            count--;
        }
        if(count>max){
            max=count;
        }
    }
    return max;
}
let str="100110";