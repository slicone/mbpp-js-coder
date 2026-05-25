//Write a function to calculate the wind chill index rounded to the next integer given the wind velocity in km/h and a temperature in celsius.
function wind_chill(v, t){

    let wci = 35.74 + 0.6215 * t - 35.75 * Math.pow(v, 0.16) + 0.4275 * t * Math.pow(v, 0.16);
    return Math.round(wci);
}
