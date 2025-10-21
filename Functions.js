//define the function
function mathew(){
    console.log('MATHEW How are you! podo dai!')
}
//calling the function
mathew()


import { powerFunction } from './ReusableFunctions.js';

//call the function
printHello()
printMessage('How are you doing?')
addNumbers(10,20)
addNumbers(12,13)
powerFunction(1,5) 

let output = squareNum(15)
console.log('Output is ' + output)


// define the function
function printHello(){
    console.log('Hello World- Whats Up')
    console.log('This is line-2')
}


// parameters in the function
function printMessage(var1){
    console.log(var1)
}

// add two numbers
function addNumbers(num1, num2){
    console.log('Result is ' + (num1 + num2))
}

// function with  return value
function squareNum(num){
    let result = num * num
    return result
}



