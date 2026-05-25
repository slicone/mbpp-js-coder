//Write a jsthon function to convert complex numbers to polar coordinates.
function convert(numbers){

    var result = [];
    for(var i=0;i<numbers.length;i++){
        var x = numbers[i].real;
        var y = numbers[i].imaginary;
        var r = Math.sqrt(x*x + y*y);
        var theta = Math.atan2(y,x);
        result.push({r:r,theta:theta});
    }
    return result;
}
var numbers = [{real:1,imaginary:1},{real:-1,imaginary:1}];