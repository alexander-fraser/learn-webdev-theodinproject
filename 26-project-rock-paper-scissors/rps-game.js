// Required to use prompt function in NodeJS. 
const prompt = require('prompt-sync')();

console.log("Welcome to Rock, Paper, Scissors!");

function getComputerChoice() {
    switch (Math.trunc(Math.random() * 3)) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        default:
            return "scissors";
    }
}

console.log(getComputerChoice());