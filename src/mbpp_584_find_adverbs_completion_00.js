//Write a function to find the first adverb ending with ly and its positions in a given string.
function find_adverbs(text){

    let adverbs = [];
    for(let i=0;i<text.length;i++){
        if(text[i] === 'l' && text[i+1] === 'y'){
            adverbs.push(text.substring(i,i+3));
        }
    }
    return adverbs;
}
let text = "She quickly ran to the store. She then looked at her watch.";