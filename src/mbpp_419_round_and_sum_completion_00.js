//Write a function to round every number of a given array of numbers and print the total sum multiplied by the length of the array.
function round_and_sum(list1){

    var sum = 0;
    for(var i=0; i<list1.length; i++){
        list1[i] = Math.round(list1[i]);
        sum += list1[i];
    }
    console.log(sum*list1.length);
}
round_and_sum([1.2,3.4,5.6]); //output: 78
round_and_sum([1.1,2.2,3.3]); //output: 18
round_and_sum([1.9,2.9,3.9]); //output: 66