console.log("hello world")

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

console.log(getComputerChoice());