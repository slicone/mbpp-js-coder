//Write a function to find maximum run of uppercase characters in the given string.
function max_run_uppercase(test_str){

    let count = 0;
    let max_count = 0;

    for(let i=0; i<test_str.length; i++){
        if(test_str[i] === test_str[i].toUpperCase()){
            count++;
            if(count > max_count){
                max_count = count;
            }
        }else{
            count = 0;
        }
    }

    return max_count;
}
