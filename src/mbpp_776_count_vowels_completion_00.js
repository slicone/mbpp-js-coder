//Write a function to count those characters which have vowels as their neighbors in the given string.
function count_vowels(test_str){

    var vowel = ['a','e','i','o','u'];
    var count = 0;
    for(var i=1;i<test_str.length-1;i++){
        if(vowel.includes(test_str[i])){
            if(vowel.includes(test_str[i+1]) || vowel.includes(test_str[i-1])){ 
                count++;
            }
        }
    }
    return count;
}