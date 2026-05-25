//Write a function to find the intersection of two arrays.
function intersection_array(array_nums1, array_nums2){

    let result = [];
    for(let i=0; i<array_nums1.length; i++){
        if(array_nums2.includes(array_nums1[i])){
            result.push(array_nums1[i]);
        }
    }
    return result;
}