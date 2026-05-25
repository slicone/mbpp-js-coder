//Write a jsthon function to remove first and last occurrence of a given character from the string.
function remove_Occ(s, ch){

    let new_s = s.replace(ch, '');
    return new_s;
}