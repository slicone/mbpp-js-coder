//Write a jsthon function to check whether an array of numbers contains only one distinct element or not.
function unique_Element(arr){

    var count=0;
    for(var i=0;i<arr.length;i++){
        if(count==1){
            return true;
        }
        else{
            if(arr[i]==arr[i+1]){
                count++;
            }
            else{
                count=0;
            }
        }
    }
    return false;
}
var arr=[2,3,4,5];