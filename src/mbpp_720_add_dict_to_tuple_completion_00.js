//Write a function to add an object to the array. The output should be an array.
function add_dict_to_tuple(test_tup, test_dict){

    return tuple + (test_dict,)
}

#Test case
tuple = (10, 20, 30)
dict = {'a': 40, 'b': 50}
print(add_dict_to_tuple(tuple, dict)) # Output: (10, 20, 30, {'a': 40, 'b': 50})