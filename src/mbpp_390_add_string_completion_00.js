//Write a function to apply a given format string to all of the elements in an array.
function add_string(list_, string){

    for(let i = 0; i < list_.length; i++){
        list_[i] += string;
    }
    return list_;
}
