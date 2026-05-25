//Write a jsthon function to toggle bits of the number except the first and the last bit. https://www.geeksforgeeks.org/toggle-bits-number-expect-first-last-bits/
function toggle_middle_bits(n){

    var mask = (1 << n) - 3;
    return n ^ mask;
}