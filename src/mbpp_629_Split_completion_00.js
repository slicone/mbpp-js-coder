//Write a jsthon function to find even numbers from an array of numbers.
function Split(list){

    var even = list.filter(function(num){
        return num % 2 === 0;
    });
    console.log(even);
}
Split([1,2,3,4,5,6]);