//Write a function to get the frequency of all the elements in an array, returned as an object.
function freq_count(list1){

    let obj = {};
    for(let i=0;i<list1.length;i++){
        if(obj[list1[i]]){
            obj[list1[i]]++;
        }else{
            obj[list1[i]]=1;
        }
    }
    return obj;
}