//Write a function to convert rgb color to hsv color. https://www.geeksforgeeks.org/program-change-rgb-color-model-hsv-color-model/
function rgb_to_hsv(r, g, b){

    let max = Math.max(r,g,b);
    let min = Math.min(r,g,b);

    let h;
    if(max == min){
        h = 0;
    }else{
        let d = max - min;
        let s = d / max;

        let r1 = (max-r) / d;
        let g1 = (max-g) / d;
        let b1 = (max-b) / d;

        if(r == max){
            h = b1 - g1;
        }else if(g == max){
            h = 2 + r1 - b1;
        }else{
            h = 4 + g1 - r1;
        }

        h *= 60;
        if(h < 0){
            h += 360;
        }
    }

    let v = max / 255;

    return [h,s,v];
}
