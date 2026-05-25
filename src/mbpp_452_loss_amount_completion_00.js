//Write a function that gives loss amount on a sale if the given amount has loss else return 0.
function loss_amount(actual_cost, sale_amount){

    let loss = actual_cost - sale_amount;
    if(loss > 0){
        return loss;
    }else{
        return 0;
    }
}