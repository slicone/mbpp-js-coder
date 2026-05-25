//Write a function to check if the given expression is balanced or not. https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/
function check_expression(exp){

    var stack = [];
    for(var i=0;i<exp.length;i++){
        if(exp[i]=='(' || exp[i]=='{' || exp[i]=='['){
            stack.push(exp[i]);
        }
        else{
            if(stack.length==0){
                return false;
            }
            var top=stack.pop();
            if((top=='(' && exp[i]==')') || (top=='{' && exp[i]=='}') || (top=='[' && exp[i]==']')){
                continue;
            }else{
                return false;
            }
        }
    }
    if(stack.length==0){
        return true;
    }else{
        return false;
    }
}