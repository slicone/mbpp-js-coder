//Write a function to find the maximum absolute product between numbers in pairs of arrays within a given array.
function max_product_tuple(list1){

    let max_product = 0;
    for(let i=0;i<list1.length-1;i++){
        let product = Math.abs(list1[i]*list1[i+1]);
        if(product>max_product){
            max_product = product;
        }
    }
    return max_product;
}
let list1 = [2,3,-4,5];