function getComputerChoice(){
    const result = Math.floor(Math.random() * 3);
    console.log(result);
    
    if (result === 0){
        return 'rock';
    } else if (result === 1){
        return 'paper';
    } else {
        return 'scissors'
    };
};

function getHumanChoice(){
    const humanInput = prompt('Rock-Paper-Scissors! \nEnter your choice below:');
    return humanInput.toLowerCase();
}

// players' scores
let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){

    if (humanChoice === computerChoice){
        console.log(`It's a draw! Try again\nYour score: ${humanScore} - PC score: ${computerScore}`);
    } else if ((humanChoice === 'rock' && computerChoice === 'paper') || (humanChoice === 'paper' && computerChoice === 'scissors') || (humanChoice === 'scissors' && computerChoice === 'rock')){
        console.log(`You lose! ${computerChoice} beats ${humanChoice}!\nYour score: ${humanScore}  -  PC score: ${computerScore}`);
        computerScore++;
    }  
    else {
        console.log(`You win! ${humanChoice} beats ${computerChoice}!\nYour score: ${humanScore} - PC score: ${computerChoice}`);
        humanScore++;
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(humanSelection, computerSelection);