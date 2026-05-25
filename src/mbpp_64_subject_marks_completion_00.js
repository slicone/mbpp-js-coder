//Write a function to sort an array of arrays using the second value of each array.
function subject_marks(subjectmarks){

    return subjectmarks.sort(function(a,b){
        return a[1]-b[1];
    });
}