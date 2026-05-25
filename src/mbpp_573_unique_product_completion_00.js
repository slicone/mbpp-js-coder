//Write a jsthon function to calculate the product of the unique numbers in a given array.
function unique_product(list_data){

    var unique_list = [];
    for(var i=0;i<list_data.length;i++){
        if(unique_list.indexOf(list_data[i]) == -1){
            unique_list.push(list_data[i]);
        }
    }
    var product = 1;
    for(var i=0;i<unique_list.length;i++){
        product *= unique_list[i];
    }
    return product;
}
var list_data = [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20];