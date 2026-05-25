//Write a function to reverse words seperated by spaces in a given string.
function reverse_words(s){

    let arr = s.split(' ');
    let reversed_arr = arr.reverse();
    return reversed_arr.join(' ');
}