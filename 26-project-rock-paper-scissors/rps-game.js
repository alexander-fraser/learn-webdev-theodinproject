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

function getHumanChoice() {
    let inputString = prompt("Choose rock, paper, or scissors: ");
    switch (inputString) {
        case "r":
            return "rock";
        case "p":
            return "paper";
        case "s":
            return "scissors";
        default:
            console.log("invalid input");
            break;
    }
}

console.log(getComputerChoice());
console.log(getHumanChoice());