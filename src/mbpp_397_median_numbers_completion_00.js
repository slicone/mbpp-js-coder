//Write a function to find the median of three numbers.
function median_numbers(a, b, c){

    if (a <= b && b <= c) {
        return b;
    } else if (a <= c && c <= b) {
        return c;
    } else if (b <= a && a <= c) {
        return a;
    } else if (b <= c && c <= a) {
        return c;
    } else if (c <= a && a <= b) {
        return a;
    } else if (c <= b && b <= a) {
        return b;
    }
}