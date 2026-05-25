//Write a function that takes in an array of arrays and returns an object mapping each unique array to the number of times it occurs in the array.
function check_occurences(test_list){

    let result = {};
    for(let i=0;i<test_list.length;i++){
        if(result[test_list[i]]){
            result[test_list[i]]++;
        }else{
            result[test_list[i]]=1;
        }
    }
    return result;
}
