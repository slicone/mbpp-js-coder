//Write a function to merge three arrays into a single sorted array.
function merge_sorted_list(num1, num2, num3){

    let merged_array = [];
    let i = 0;
    let j = 0;
    let k = 0;

    while(i < num1.length && j < num2.length && k < num3.length){
        if(num1[i] <= num2[j] && num1[i] <= num3[k]){
            merged_array.push(num1[i]);
            i++;
        }else if(num2[j] <= num1[i] && num2[j] <= num3[k]){
            merged_array.push(num2[j]);
            j++;
        }else{
            merged_array.push(num3[k]);
            k++;
        }
    }

    while(i < num1.length){
        merged_array.push(num1[i]);
        i++;
    }

    while(j < num2.length){
        merged_array.push(num2[j]);
        j++;
    }

    while(k < num3.length){
        merged_array.push(num3[k]);
        k++;
    }

    return merged_array;
}

let num1 = [1, 4, 7];
let num2 = [2, 5, 8];
let num3 = [3, 6, 9];
