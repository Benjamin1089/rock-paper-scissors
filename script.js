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

const output = document.querySelector(".output");
const scoreboard = document.querySelector(".score");
const winnerDisplay = document.querySelector(".winner")

function playRound(humanChoice, computerChoice) {
    if (humanScore < 5 && computerScore < 5) {
        humanChoice = humanChoice.toLowerCase();
        
        if (humanChoice == computerChoice) {
            let result = document.createElement("p");
            result.textContent = "It's a tie!";
            output.appendChild(result);
        } else if (humanChoice == "rock") {
            if (computerChoice == "paper") {
                computerScore++;
                let result = document.createElement("p");
                result.textContent = "You lose! Paper covers rock!";
                output.appendChild(result);
            } else {
                humanScore++;
                let result = document.createElement("p");
                result.textContent = "You win! Rock crushes scissors!";
                output.appendChild(result);
            }
        } else if (humanChoice == "paper") {
            if (computerChoice == "rock") {
                humanScore++;
                let result = document.createElement("p");
                result.textContent = "You win! Paper covers rock!";
                output.appendChild(result);;
            } else {
                computerScore++;
                let result = document.createElement("p");
                result.textContent = "You lose! Scissors cuts paper!";
                output.appendChild(result);
            }
        } else {
            if (computerChoice == "rock") {
                computerScore++;
                let result = document.createElement("p");
                result.textContent = "You lose! Rock crushes scissors!";
                output.appendChild(result);
            } else {
                humanScore++;
                let result = document.createElement("p");
                result.textContent = "You win! Scissors cuts paper!";
                output.appendChild(result);
            }
        }
        scoreboard.textContent = `Player: ${humanScore} - Computer: ${computerScore}`;
        if (humanScore == 5) {
            winnerDisplay.textContent = "You win!";
        } else if (computerScore == 5) {
            winnerDisplay.textContent = "You lose!";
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
