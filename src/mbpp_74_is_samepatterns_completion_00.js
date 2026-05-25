//Write a function to check whether it follows the sequence given in the patterns array.
function is_samepatterns(colors, patterns){

    for(let i=0;i<patterns.length;i++){
        let count = 0;
        for(let j=i;j<patterns[i].length;j++){
            if(colors[j] === patterns[i][j]){
                count++;
            }
        }
        if(count !== patterns[i].length){
            return false;
        }
    }
    return true;
}