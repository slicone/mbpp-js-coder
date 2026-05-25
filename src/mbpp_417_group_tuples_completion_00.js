//Write a function to find common first element in given array of arrays.
function group_tuples(Input){

    let result = [];
    for(let i=0;i<Input.length;i++){
        for(let j=i+1;j<Input.length;j++){
            if(JSON.stringify(Input[i]) === JSON.stringify(Input[j])){
                result.push(Input[i]);
            }
        }
    }
    return result;
}