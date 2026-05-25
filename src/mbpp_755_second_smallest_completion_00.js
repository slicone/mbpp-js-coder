//Write a function to find the second smallest number in an array.
function second_smallest(numbers){

    let min = Infinity;
    let second_min = Infinity;

    for(let i=0; i<numbers.length; i++){
        if(numbers[i] < min){
            second_min = min;
            min = numbers[i];
        } else if(numbers[i] < second_min && numbers[i] !== min){
            second_min = numbers[i];
        }
    }

    return second_min === Infinity ? -1 : second_min;
}
