let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let randNum = Math.random();
    if (randNum < 0.34) {
        return("Rock");
    } else if(randNum < 0.67) {
        return("Paper");
    }
    else {
        return("Scissors");
    }
}

function getHumanChoice() {
    let choice = prompt("Rock, Paper, or Scissors?");
    return(choice);
}

console.log(getComputerChoice());
console.log(getHumanChoice());