//Union 
// let age: number | string 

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



// User Defined Types

// let seatAllotment: 'Aisle' | 'Middle' | 'Window'

// seatAllotment = 'Middle'


//Array
// let studentNames = ['Lola', 'Bola', 'Tola', 'Fola']

// studentNames.push(0)

// let studentAge:number[] = []


// studentAge.push('lola')


// let student:[string, number][] = [['Lola', 25], ['Bola', 90], ['Fola', 60]]


//enum

enum trafficColor { Red, Yellow, Green }

// let color: trafficColor = trafficColor.Yellow

function traffic(colour:trafficColor){
    if (colour == trafficColor.Green) {
        console.log( 'Go');
    } else if (colour == trafficColor.Yellow) {
        console.log( 'Get ready');
    } else {
        console.log( 'Stop');
    }
}

traffic(trafficColor.Red)




export { }