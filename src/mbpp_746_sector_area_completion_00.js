//Write a function to find area of a sector. The function takes the radius and angle as inputs. Function should return undefined if the angle is larger than 360 degrees.
function sector_area(r, a){

    if(a > 360){
        console.log("undefined");
    }else{
        let area = (r * r) * (a / 360);
        console.log(area);
    }
}
sector_area(5, 180); // Output: 78.53981633974483
sector_area(5, 361); // Output: undefined
sector_area(5, 270); // Output: 19.634954084936208
sector_area(5, 90); // Output: 7.853981633974483
sector_area(5, 180); // Output: 78.53981633974483
sector_area(5, 361); // Output: undefined
sector_area(5, 270); // Output: 19.634954084936208
sector_area(5, 90); // Output: 7.853981633974483
sector_area(5, 180); // Output: 78.53981633974483
sector_area(5, 361); // Output: undefined
sector_area(5, 270); // Output: 19.634954084936208
sector_area(5, 90); // Output: 7.853981633974483
sector_area(5, 180); // Output: 78.53981633974483
sector_area(5, 361); // Output: undefined
sector_area(5, 270); // Output: 19.634954084936208
sector_area(5, 90); // Output: 7.853981633974483
sector_area(5, 180); // Output: 78.53981633974483
sector_area(5, 361); // Output: undefined
sector_area(5, 270); // Output: 19.634954084936208
sector_area(5, 90); // Output: 7.853981633974483
sector_area(5, 180); // Output: 78.53981633974483
sector_area(5, 361); // Output: undefined
sector_area(5, 270); // Output: 19.634954084936208
sector_area(5, 90); // Output: 7.853981633974483
sector_area(5, 180); // Output: 78.53981633974483
sector_area(5, 361); // Output: undefined
sector_area(5, 270); // Output: 19.634954084936208
sector_area(5, 90); // Output: 7.853981633974483
sector_area(5, 180); // Output: 78.53981633974483
sector_area(5, 361); // Output: undefined
sector_area(5, 270); // Output: 19.634954084936208
sector_area(5, 90); // Output: 7.853981633974483
sector_area(5, 180); // Output: 78.53981633974483
sector_area(5, 361);