//Write a function which given a matrix represented as an array of arrays returns the max of the n'th column.
function max_of_nth(test_list, N){
 
    return Math.max.apply(null, test_list.map(function(x) {return x[N]})); 
} 
