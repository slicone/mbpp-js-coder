//Write a function to count the number of characters in a string that occur at the same position in the string as in the English alphabet (case insensitive).
function count_char_position(str1){

    let count = 0;
    for(let i=0;i<str1.length;i++){
        if((str1[i].toLowerCase() == "a" && i==0) || 
           (str1[i].toLowerCase() == "b" && i==1) ||
           (str1[i].toLowerCase() == "c" && i==2) ||
           (str1[i].toLowerCase() == "d" && i==3) ||
           (str1[i].toLowerCase() == "e" && i==4) ||
           (str1[i].toLowerCase() == "f" && i==5) ||
           (str1[i].toLowerCase() == "g" && i==6) ||
           (str1[i].toLowerCase() == "h" && i==7) ||
           (str1[i].toLowerCase() == "i" && i==8) ||
           (str1[i].toLowerCase() == "j" && i==9) ||
           (str1[i].toLowerCase() == "k" && i==10) ||
           (str1[i].toLowerCase() == "l" && i==11) ||
           (str1[i].toLowerCase() == "m" && i==12) ||
           (str1[i].toLowerCase() == "n" && i==13) ||
           (str1[i].toLowerCase() == "o" && i==14) ||
           (str1[i].toLowerCase() == "p" && i==15) ||
           (str1[i].toLowerCase() == "q" && i==16) ||
           (str1[i].toLowerCase() == "r" && i==17) ||
           (str1[i].toLowerCase() == "s" && i==18) ||
           (str1[i].toLowerCase() == "t" && i==19) ||
           (str1[i].toLowerCase() == "u" && i==20) ||
           (str1[i].toLowerCase() == "v" && i==21) ||
           (str1[i].toLowerCase() == "w" && i==22) ||
           (str1[i].toLowerCase() == "x" && i==23) ||
           (str1[i].toLowerCase() == "y" && i==24) ||
           (str1[i].toLowerCase() == "z" && i==25)){
            count++;
        }
    }
    return count;
}