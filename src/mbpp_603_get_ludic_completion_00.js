//Write a function to get all lucid numbers smaller than or equal to a given integer.
function get_ludic(n){

    var ludic = [];
    for(var i=1;i<=n;i++){
        if(i%2==0 || i%3==0 || i%5==0){
            ludic.push(i);
        }
    }
    return ludic;
}