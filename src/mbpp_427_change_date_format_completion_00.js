//Write a function to convert a date of yyyy-mm-dd format to dd-mm-yyyy format.
function change_date_format(dt){

    let arr = dt.split('-');
    return `${arr[2]}-${arr[1]}-${arr[0]}`;
}