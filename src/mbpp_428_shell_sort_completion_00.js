//Write a function to sort the given array by using shell sort.
function shell_sort(my_list){

    var gap = Math.floor(my_list.length/2);
    while(gap > 0){
        for(var i=gap;i<my_list.length;i++){
            var temp = my_list[i];
            var j=i-gap;
            while(j>=0 && temp < my_list[j]){
                my_list[j+gap] = my_list[j];
                j -= gap;
            }
            my_list[j+gap] = temp;
        }
        gap = Math.floor(gap/2);
    }
}
var my_list = [1,4,3,5,6,7,8,9,10];
shell_sort(my_list);