//Write a function to remove the parenthesis and what is inbetween them from a string.
function remove_parenthesis(items){

    let result = items.replace(/\(\)/g, '');
    return result;
}