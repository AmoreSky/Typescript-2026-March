"use strict";
// let age: number | string 
Object.defineProperty(exports, "__esModule", { value: true });
// age = 80.99
// age = 'lola'
// if(typeof age === "string"){
//     age = 'lola'
//     console.log( age.toUpperCase());   
// } else{
//     // age = 80
//     console.log(age.toFixed());
//  }
// let result = true;
// const getResult = () => {
// }
// let seatAllotment: 'Aisle' | 'Middle' | 'Window'
// seatAllotment = 'Middle'
// let studentNames = ['Lola', 'Bola', 'Tola', 'Fola']
// studentNames.push(0)
// let studentAge:number[] = []
// studentAge.push('lola')
// let oruko = 'Ademola'
// console.log(typeof oruko);
// let student:[string, number][] = [['Lola', 25], ['Bola', 90], ['Fola', 60]]
var trafficColor;
(function (trafficColor) {
    trafficColor[trafficColor["Red"] = 0] = "Red";
    trafficColor[trafficColor["Yellow"] = 1] = "Yellow";
    trafficColor[trafficColor["Green"] = 2] = "Green";
})(trafficColor || (trafficColor = {}));
// let color: trafficColor = trafficColor.Yellow
function traffic(colour) {
    if (colour == trafficColor.Green) {
        console.log('Go');
    }
    else if (colour == trafficColor.Yellow) {
        console.log('Get ready');
    }
    else {
        console.log('Stop');
    }
}
traffic(trafficColor.Red);
