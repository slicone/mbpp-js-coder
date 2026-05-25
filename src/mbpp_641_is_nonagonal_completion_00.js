//Write a function to find the nth nonagonal number.
function is_nonagonal(n){

    return Math.sqrt(1 + 8 * n) % 2 === 0;
}
