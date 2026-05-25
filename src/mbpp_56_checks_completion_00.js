//Write a jsthon function to check if a given number is one less than twice its reverse.
function checks(n){

    var rev = parseInt(n.toString().split('').reverse().join(''));
    return n === 2*rev -1;
}