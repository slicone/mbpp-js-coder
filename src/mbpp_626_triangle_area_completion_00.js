//Write a jsthon function to find the area of the largest triangle that can be inscribed in a semicircle with a given radius.
function triangle_area(r){

    let s = r * 2;
    let area = Math.sqrt(s*(s-r)*(s-r)*(s-r));
    return area;
}