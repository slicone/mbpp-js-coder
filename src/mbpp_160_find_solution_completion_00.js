//Write a function that returns integers x and y that satisfy ax + by = n as an array, or return undefined if no solution exists.
function find_solution(a, b, n){

    let x = 0;
    let y = 0;

    while (x * a + y * b < n) {
        x++;
        y = Math.floor((n - x * a) / b);
    }

    if (x * a + y * b === n) {
        return [x, y];
    } else {
        return undefined;
    }
}
