//Write a function to check if all values are same in an object.
function check_value(dict, n){

    for(let i=0;i<n;i++){
        if(dict[i]!==dict[0]){
            return false;
        }
    }
    return true;
}
let dict = {1:2, 2:2, 3:2};