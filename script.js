let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let randNum = Math.random();
    if (randNum < 0.34) {
        return("rock");
    } else if(randNum < 0.67) {
        return("paper");
    }
    else {
        return("scissors");
    }
}

function getHumanChoice() {
    let choice = prompt("Rock, Paper, or Scissors?");
    return(choice);
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    
    if (humanChoice == computerChoice) {
        console.log("It's a tie!");
    } else if (humanChoice == "rock") {
        if (computerChoice == "paper") {
            computerScore++;
            console.log("You lose! Paper covers rock!");
        } else {
            humanScore++;
            console.log("You win! Rock crushed scissors!");
        }
    } else if (humanChoice == "paper") {
        if (computerChoice == "rock") {
            humanScore++;
            console.log("You win! Paper covers rock!");
        } else {
            computerScore++;
            console.log("You lose! Scissors cuts paper!");
        }
    } else {
        if (computerChoice == "rock") {
            computerScore++;
            console.log("You lose! Rock crushes scissors!");
        } else {
            humanScore++;
            console.log("You win! Scissors cuts paper!");
        }
    }
}

const rButton = document.querySelector("#rock");
rButton.addEventListener("click", function() {
    playRound("rock", getComputerChoice());
});

const pButton = document.querySelector("#paper");
pButton.addEventListener("click", function() {
    playRound("paper", getComputerChoice());
});

const sButton = document.querySelector("#scissors");
sButton.addEventListener("click", function() {
    playRound("scissors", getComputerChoice());
});
