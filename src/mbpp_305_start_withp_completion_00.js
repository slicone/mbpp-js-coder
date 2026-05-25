//Write a function to return two words from an array of words starting with letter 'p'.
function start_withp(words){

    for(let i=0;i<words.length;i++){
        if(words[i][0]=='p'){
            return [words[i],words[i+1]];
        }
    }
}