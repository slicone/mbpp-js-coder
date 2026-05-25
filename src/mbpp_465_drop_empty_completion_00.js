//Write a function to drop empty items from a given object.
function drop_empty(dict1){

    for(let key in dict1){
        if(dict1[key] === null || dict1[key] === undefined || dict1[key] === ''){
            delete dict1[key];
        }
    }
    return dict1;
}