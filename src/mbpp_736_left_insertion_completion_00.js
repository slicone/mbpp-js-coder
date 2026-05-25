//Write a function to locate the left insertion point for a specified value in sorted order. https://www.w3resource.com/jsthon-exercises/data-structures-and-algorithms/jsthon-data-structure-exercise-24.php
function left_insertion(a, x){

    var i = 0;
    while(i < a.length && a[i] <= x){
        i++;
    }
    return i;
}