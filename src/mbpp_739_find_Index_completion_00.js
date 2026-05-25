//Write a jsthon function to find the index of smallest triangular number with n digits. https://www.geeksforgeeks.org/index-of-smallest-triangular-number-with-n-digits/
function find_Index(n){

    let i = 1;
    while(true){
        if(i*(i+1)/2 >= Math.pow(10,n)){
            return i-1;
        }
        i++;
    }
}