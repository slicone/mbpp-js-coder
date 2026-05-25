//Write a function to find the minimum product from the pairs of arrays within a given array.
function min_product_tuple(list1){

    let min = list1[0][0] * list1[0][1];
    for(let i=0;i<list1.length;i++){
        for(let j=0;j<list1[i].length;j++){
            if(min > list1[i][j] * list1[i][j+1]){
                min = list1[i][j] * list1[i][j+1];
            }
        }
    }
    return min;
}