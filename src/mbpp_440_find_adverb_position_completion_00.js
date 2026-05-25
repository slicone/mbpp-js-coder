//Write a function to find the first adverb and their positions in a given sentence.
function find_adverb_position(text){

    var adverbs = ["quickly", "slowly", "carefully", "happily", "sadly"];
    for(var i=0; i<adverbs.length; i++){
        if(text.includes(adverbs[i])){
            return [text.indexOf(adverbs[i]), adverbs[i]];
        }
    }
    return null;
}
var text = "The cat quickly jumps over the lazy dog.";