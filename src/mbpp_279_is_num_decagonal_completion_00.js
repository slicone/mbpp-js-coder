//Write a function to find the nth decagonal number.
function is_num_decagonal(n){

    return (5*n*n + 20*n + 1) % 6 == 0;
}
