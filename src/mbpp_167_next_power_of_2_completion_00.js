//Write a jsthon function to find the smallest power of 2 greater than or equal to n.
function next_power_of_2(n){

    if (n <= 0) return 1;
    let power = 1;
    while (power < n) {
        power *= 2;
    }
    return power;
}