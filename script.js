function getComputerChoice() {
    const randomNumber = Math.random() * 3;
    if(randomNumber <= 1) {
        return "rock";
    }
    else if(randomNumber <= 2) {
        return "paper";
    }
    else {
        return "scissors";
    }
}

function getHumanChoice() {
   return prompt("What is your choice?");
    
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let roundsToPlay = prompt("How many rounds do you want to play?");
    function playRound(humanChoice, computerChoice) {
         humanChoice = getHumanChoice();
         computerChoice = getComputerChoice();
        humanChoice = humanChoice.toLowerCase();
        if(humanChoice === computerChoice) {
            console.log("It'a a tie!");
        }
        else if(humanChoice === "rock" && computerChoice === "scissors") {
            humanScore++
            console.log("Rock beat scissors- you win!");
        }
        else if(humanChoice === "rock" && computerChoice === "paper") {
            computerScore++
            console.log("Paper beats rock- you lose!");
        }
        else if(humanChoice === "paper" && computerChoice === "scissors") {
            computerScore++
            console.log("scissors beats paper- you lose!");
        }
        else if(humanChoice === "paper" && computerChoice === "rock") {
            humanScore++
            console.log("Paper beats rock- you win!");
        }
        else if(humanChoice === "scissors" && computerChoice === "rock") {
            computerScore++
            console.log("rock beats scissors- you lose!")
        }    
        else if(humanChoice === "scissors" && computerChoice === "paper") {
            humanScore++
            console.log("Scissors beat paper- you win!");
        }
        } 
    for (let numberOfRounds = 0; numberOfRounds < roundsToPlay; numberOfRounds++) {
        playRound();
        }
        if(humanScore === computerScore) {
            console.log("It's a tie!");
        }
        else if(humanScore < computerScore) {
            console.log("You lose!");
        }
        else {
            console.log("You Win!");
        }
        }

playGame();