//Write a function to find the difference of the first even and first odd number of a given array.
function diff_even_odd(list1){

    var even = list1.filter(function(num){
        return num % 2 === 0;
    });
    var odd = list1.filter(function(num){
        return num % 2 !== 0;
    });
    if(even.length > 0 && odd.length > 0){
        return even[0] - odd[0];
    }else{
        return "No even or odd numbers found in the list.";
    }
}
var list1 = [1, 3, 5, 7, 9, 2, 4, 6, 8];