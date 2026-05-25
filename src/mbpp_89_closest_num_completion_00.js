//Write a function to find the closest smaller number than n.
function closest_num(N){

    var num = N;
    while(num > 0){
        if(num % 10 < N % 10)
            return num;
        num--;
    }
}