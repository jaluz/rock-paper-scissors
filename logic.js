function getComputerChoice(){
    const result = Math.floor(Math.random() * 3);

    if (result === 0){
        console.log("rock");
    } else if (result === 1){
        console.log("paper");
    } else ( console.log("scissors"));
};

function getHumanChoice(){
    const humanInput = prompt('Rock-Paper-Scissors! \nEnter your choice below:');

    console.log(humanInput);
}

// players' scores
const humanScore = 0;
const computerScore = 0;

function playRound(humanChoice, computerChoice){
    const playerChoice = humanChoice.toLowerCase();

    if (playerChoice === 'rock' && computerChoice === 'paper' || playerChoice === 'paper' && computerChoice === 'scissors' || playerChoice === 'scissors' && computerChoice === 'rock'){
        console.log(`You lose! ${computerChoice} beats ${playerChoice}!\n${humanScore}  -  ${computerScore}`);
        computerScore++;
    } else if(playerChoice === computerChoice){
        console.log(`It's a draw! Try again\n${humanScore} - ${computerScore}`);
    } else{
        console.log(`You win! ${playerChoice} beats ${computerChoice}!\n${humanScore} - ${computerChoice}`);
        humanScore++;
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);