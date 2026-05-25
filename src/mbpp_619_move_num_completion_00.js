//Write a function to move all the numbers to the end of the given string.
function move_num(test_str){

    var num = test_str.match(/\d+/g);
    var str = test_str.replace(/\d+/g, '');
    return str + num.join('');
}