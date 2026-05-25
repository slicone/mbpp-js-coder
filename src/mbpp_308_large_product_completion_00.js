//Write a function to find the specified number of largest products from two given arrays, selecting one factor from each array.
function large_product(nums1, nums2, N){

    let res = [];
    for(let i=0;i<N;i++){
        let max1 = -Infinity;
        let max2 = -Infinity;
        for(let j=0;j<nums1.length;j++){
            if(max1 < nums1[j]){
                max1 = nums1[j];
            }
        }
        for(let k=0;k<nums2.length;k++){
            if(max2 < nums2[k]){
                max2 = nums2[k];
            }
        }
        res.push(max1 * max2);
    }
    return res;
}