let num = 1
while(num <= 10){
    console.log(num)
    num = num + 1 
}

let tables = 12
let index = 0
while(index<=10)
{
    console.log(tables*index)
    index++
}

let even = 2
while(even<=50)
{
    if(even%2==0)
        console.log(even)
    even++
}


//Reverse the number

let number = 340
let reverse = 0
while(number>0)
{
    let rem = number % 10   //5
    reverse = (10 * reverse)+ rem
    number = Math.floor(number / 10)
}
console.log("the reverse of the given number is " +reverse)

// find the sum of all digits in given number using while loop and math operation

let x = 554679
let sum = 0

while(x>0)
{
    let rem = x%10
    sum = rem+sum
    x=Math.floor(x/10)
}
console.log("Addition of given number is " + sum)


// Print 1 to 20 using for loop

for(let num=1; num<=20; num++){
    console.log(num)
}


let arrNames = ['Mike','Ronny','Julie','Vibha','Pankaj','Preeti']

// option -1 using for each loop
for(let i in arrNames){    //in is used in foreach loop
    console.log('Name is ' + arrNames[i])
}

//option 2 using normal for loop
for(let i=0; i<=arrNames.length-1; i++)
{
   console.log(arrNames[i])
}

//reverse the given names in the array

for(let i=arrNames.length-1; i>=0; i--)
{
    console.log("the reversed array is " +arrNames[i])
}

//to reverse by using "reverse function"

 arrNames = ['Mike','Ronny','Julie','Vibha','Pankaj','Preeti']
arrNames.reverse()
console.log(arrNames)

