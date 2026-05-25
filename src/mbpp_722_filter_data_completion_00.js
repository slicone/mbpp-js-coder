//The input is given as - an object with a student name as a key and an array of float (student_height, student_weight) as a value, - minimal height, - minimal weight. Write a function to filter students that have height and weight above the minimum.
function filter_data(students, h, w){

    let filtered_students = [];
    for(let student in students){
        if(students[student][0] > h && students[student][1] > w){
            filtered_students.push(student);
        }
    }
    return filtered_students;
}