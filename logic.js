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
    let rounds = 0;

    function playRound(humanChoice, computerChoice) {

        if (humanChoice === computerChoice) {
            rounds++;
            console.log(`ROUND ${rounds}  -  It's a draw! Try again`);
        } else if (
            (humanChoice === 'rock' && computerChoice === 'paper') || (humanChoice === 'paper' && computerChoice === 'scissors') || (humanChoice === 'scissors' && computerChoice === 'rock')
        ) {
            computerScore++;
            rounds++;
            console.log(`ROUND ${rounds}  -  You lose! ${computerChoice} beats ${humanChoice}!`);
        }
        else {
            humanScore++;
            rounds++;
            console.log(`ROUND ${rounds}  -  You win! ${humanChoice} beats ${computerChoice}!`);
        }
        console.log(`My score: ${humanScore}  -  PC score: ${computerScore}`)
    }

    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);

        if (i === 4) {
            if (humanScore < computerScore) {
                alert("You lost the game :(");
            } else if (humanScore > computerScore) {
                alert("You won the game!");
            } else if (humanScore === computerScore) {
                alert("It's a draw!");
            }
            alert(`Final scores:\nMy score: ${humanScore}  -  PC score: ${computerScore}`)
        }
    }
}

playGame();