// Players' choices
function getComputerChoice() {
    const result = Math.floor(Math.random() * 3);

    if (result === 0) {
        return 'rock';
    } else if (result === 1) {
        return 'paper';
    } else {
        return 'scissors'
    };
};

function getHumanChoice() {
    const humanInput = prompt('Rock-Paper-Scissors! \nEnter your choice below:');
    return humanInput.toLowerCase();
}


// Game Logic
function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {

        if (humanChoice === computerChoice) {
            console.log(`It's a draw! Try again\nMy score: ${humanScore} - PC score: ${computerScore}`);
        } else if (
            (humanChoice === 'rock' && computerChoice === 'paper') || (humanChoice === 'paper' && computerChoice === 'scissors') || (humanChoice === 'scissors' && computerChoice === 'rock')
        ) {
            computerScore++;
            console.log(`You lose! ${computerChoice} beats ${humanChoice}!\nMy score: ${humanScore}  -  PC score: ${computerScore}`);
        }
        else {
            humanScore++;
            console.log(`You win! ${humanChoice} beats ${computerChoice}!\nMy score: ${humanScore} - PC score: ${computerScore}`);
        }
    }
    
    for(let i = 0; i < 5; i++){
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);

        if (i === 4 && humanScore < computerScore){
            alert(`You lost the game :(\nFinal scores:\nMy score: ${humanScore}  -  PC score: ${computerScore}`);
        } else if (i === 4 && humanScore > computerScore){
            alert(`You won the game!\nFinal scores:\nMy score: ${humanScore}  -  PC score: ${computerScore}`);
        } else if (i === 4 && humanScore === computerScore){
            alert(`It's a draw!\nFinal scores:\nMy score: ${humanScore}  -  PC score: ${computerScore}`);
        }
    }
}

playGame();