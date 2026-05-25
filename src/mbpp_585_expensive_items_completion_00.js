//Write a function to find the n most expensive items in a given dataset.
function expensive_items(items, n){

    return items.sort((a,b) => b.price - a.price).slice(0,n);
}