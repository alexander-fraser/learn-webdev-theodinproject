// Required to use prompt function in NodeJS. 
const prompt = require('prompt-sync')();

console.log("Hello World!");

let answer = prompt("What is your name? ");
console.log(answer);