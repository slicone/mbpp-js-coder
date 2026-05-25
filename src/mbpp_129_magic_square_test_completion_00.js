//Write a function to calculate whether the matrix is a magic square.
function magic_square_test(my_matrix){

    var sum = 0;
    for(var i=0; i<my_matrix.length; i++){
        sum += my_matrix[i][i];
    }
    for(var j=0; j<my_matrix.length; j++){
        sum -= my_matrix[j][j];
    }
    if(sum == 0){
        return true;
    }else{
        return false;
    }
}

var my_matrix = [
    [2,7,6],
    [9,5,1],
    [4,3,8]
];
