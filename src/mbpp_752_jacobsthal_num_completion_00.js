//Write a function to find the nth jacobsthal number. https://www.geeksforgeeks.org/jacobsthal-and-jacobsthal-lucas-numbers/ 0, 1, 1, 3, 5, 11, 21, 43, 85, 171, 341, 683, 1365, 2731, ...
function jacobsthal_num(n){

    if (n == 0) return 0;
    if (n == 1) return 1;

    let prev = 0;
    let curr = 1;

    for(let i=2; i<=n; i++){
        let temp = curr;
        curr += 2*prev;
        prev = temp;
    }

    return curr;
}
