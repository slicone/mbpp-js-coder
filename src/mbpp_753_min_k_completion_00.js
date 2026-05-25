//Write a function to find minimum k records from array array. https://www.geeksforgeeks.org/jsthon-find-minimum-k-records-from-array-array/ - in this case a verbatim cojs of test cases
function min_k(test_list, K){
 
    let result = []; 
  
    for(let i=0; i<K; i++){ 
        let min = Infinity; 
        let index = -1; 
  
        for(let j=i; j<test_list.length; j++){ 
            if(min > test_list[j]){ 
                min = test_list[j]; 
                index = j; 
            } 
        } 
  
        result.push(min); 
        test_list.splice(index, 1); 
    } 
  
    return result; 
} 
