//Write a function to find whether a given array of integers contains any duplicate element.
function test_duplicate(arraynums){

    for(let i=0;i<arraynums.length;i++){
        for(let j=i+1;j<arraynums.length;j++){
            if(arraynums[i]==arraynums[j]){
                return true;
            }
        }
    }
    return false;
}