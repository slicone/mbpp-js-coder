//Write a function takes as input two arrays [a_1,...,a_n], [b_1,...,b_n] and returns [a_1+b_1,...,a_n+b_n].
function sum_list(lst1, lst2){

    let result = [];
    for(let i=0; i<lst1.length; i++){
        result.push(lst1[i]+lst2[i]);
    }
    return result;
}
