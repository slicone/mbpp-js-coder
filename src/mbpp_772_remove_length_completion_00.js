//Write a function to remove all the words with k length in the given string.
function remove_length(test_str, K){
 
    res = test_str.split(' '); 
    for(i=0; i<res.length; i++){ 
        if(res[i].length == K) { 
            res.splice(i, 1); 
            i--; 
        } 
    } 
    return res.join(' '); 
} 

test_str = "This is a test string"; 
K = 3; 