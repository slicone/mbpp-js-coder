//Write a function to divide two arrays element wise.
function div_list(nums1, nums2){

    let result = [];
    for(let i=0; i<nums1.length; i++){
        if(nums2[i] === 0){
            return "Error: Division by zero";
        }
        result.push(nums1[i]/nums2[i]);
    }
    return result;
}