//Write a jsthon function to check whether every odd index contains odd numbers of a given array.
function odd_position(nums){

    for(let i=0;i<nums.length;i++){
        if(i%2==1){
            if(nums[i]%2!=0){
                continue;
            }
            else{
                return false;
            }
        }
    }
    return true;
}