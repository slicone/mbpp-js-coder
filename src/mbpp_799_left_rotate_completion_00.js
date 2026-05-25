//Write a function to that rotate left bits by d bits a given number. We assume that the number is 32 bit.
function left_rotate(n, d){

    return (n << d) | (n >> (32 - d));
}
