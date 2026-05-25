//Write a jsthon function to move all zeroes to the end of the given array.
function move_zero(num_list){

    var zero_count = 0;
    for(var i=0;i<num_list.length;i++){
        if(num_list[i] == 0){
            zero_count++;
        }
    }
    for(var i=0;i<zero_count;i++){
        num_list.pop();
    }
    for(var i=0;i<zero_count;i++){
        num_list.push(0);
    }
    return num_list;
}