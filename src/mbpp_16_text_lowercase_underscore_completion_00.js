//Write a function to that returns true if the input string contains sequences of lowercase letters joined with an underscore and false otherwise.
function text_lowercase_underscore(text){

    let pattern = /^[a-z]+_[a-z]+$/
    return pattern.test(text)
}