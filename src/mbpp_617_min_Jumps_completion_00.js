//Write a function to check for the number of jumps required of given length to reach a point of form (d, 0) from origin in a 2d plane.
function min_Jumps(steps, d){

    let count = 0;
    while(d > 0){
        if(d >= steps){
            d -= steps;
            count++;
        }
        else{
            return -1;
        }
    }
    return count;
}