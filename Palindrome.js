let word='mathew'

let Reverse=''

for(let i=word.length-1;i>=0;i--){

    Reverse = word[i] + Reverse

}

if (word===Reverse){

    console.log('The given string is palindrome')

}

else{

    console.log('Not a palindrome')

}

