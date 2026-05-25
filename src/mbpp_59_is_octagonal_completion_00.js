//Write a function to find the nth octagonal number.
function is_octagonal(n){

    return Math.sqrt(3*n+1)%2==0;
}