let age = 18

if(age == 18){
    console.log('Congrats - you are eligible from this year')
} else if(age>18){
    console.log('You are already eligible')
} else {
    console.log('You are not eligible')
}


let num1 = 100
let num2 = '100'


// == wll only compare the value
// === will compare data type as well as the value of two variable

if( num1 === num2){
    console.log('Matching')
}else{
    console.log('Not Matching')
}

if( num1 == num2){
    console.log('Matching')
}else{
    console.log('Not Matching')
}