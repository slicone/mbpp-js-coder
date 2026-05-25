//Write a function to convert more than one array to nested object.
function convert_list_dictionary(l1, l2, l3){

    var obj = {};
    for(var i=0; i<l1.length; i++){
        obj[l1[i]] = {name: l2[i], age: l3[i]};
    }
    return obj;
}