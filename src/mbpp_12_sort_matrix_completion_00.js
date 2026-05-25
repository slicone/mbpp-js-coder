//Write a function to sort a given matrix in ascending order according to the sum of its rows.
function sort_matrix(M){

    M.sort(function(a,b){
        return a.reduce((sum,el)=>sum+el) - b.reduce((sum,el)=>sum+el);
    });
    return M;
}