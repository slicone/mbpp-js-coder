//Write a function that takes in an array and length n, and generates all combinations (with repetition) of the elements of the array and returns an array with an array for each combination.
function combinations_colors(l, n){

    let colors = ["red", "green", "blue"];
    let result = [];
    for(let i=0; i<n; i++){
        let temp = [];
        for(let j=0; j<l; j++){
            temp.push(colors[j]);
        }
        result.push(temp);
    }
    return result;
}