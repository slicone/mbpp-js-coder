//Write a function to remove leading zeroes from an ip address.
function removezero_ip(ip){

    let result = '';
    for(let i=0;i<ip.length;i++){
        if(ip[i] != '0'){
            result += ip[i];
        }
    }
    return result;
}