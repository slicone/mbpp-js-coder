//Write a function that returns the array in an array of arrays whose sum of elements is the highest.
function max_sum_list(lists){

    let max = 0;
    let result = [];
    for(let i=0;i<lists.length;i++){
        let sum = lists[i].reduce((a,b)=>a+b,0);
        if(sum>max){
            max=sum;
            result=[lists[i]];
        }else if(sum==max){
            result.push(lists[i]);
        }
    }
    return result;
}