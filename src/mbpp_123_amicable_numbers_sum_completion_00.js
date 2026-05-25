//Write a function to sum all amicable numbers from 1 to a specified number.
function amicable_numbers_sum(limit){

    let sum = 0;
    for(let i=2;i<=limit;i++){
        let divisorsSum = 0;
        for(let j=1;j<i;j++){
            if(i%j===0){
                divisorsSum += j;
            }
        }
        if(divisorsSum === i && i !== divisorsSum){
            sum += i;
        }
    }
    return sum;
}