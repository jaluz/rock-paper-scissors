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
    
}