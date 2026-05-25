//Write a jsthon function to reverse only the vowels of a given string (where y is not a vowel).
function reverse_vowels(str1){

    let str2 = str1.split("");
    let vowels = "aeiouAEIOU";
    let i=0;
    let j=str2.length-1;

    while(i<j){
        if(vowels.includes(str2[i])){
            if(vowels.includes(str2[j])){
                let temp = str2[i];
                str2[i] = str2[j];
                str2[j] = temp;
                i++;
                j--;
            }else{
                j--;
            }
        }else{
            i++;
        }
    }

    return str2.join("");
}
