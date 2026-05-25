//Write a function to remove uneven elements in the nested mixed array.
function extract_even(test_tuple){

    let result = [];
    for(let i=0;i<test_tuple.length;i++){
        if(Array.isArray(test_tuple[i])){
            result.push(extract_even(test_tuple[i]));
        }else{
            if(test_tuple[i]%2==0){
                result.push(test_tuple[i]);
            }
        }
    }
    return result;
}