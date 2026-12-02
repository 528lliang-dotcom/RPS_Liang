//Get user name

let playerName = prompt("What is your name?");

if (playerName === "" || playerName === null) {
    playerName = "idiot";
};

document.getElementById("greeting").textContent = 'Welcome, ' + playerName + "!";
document.getElementById("playerLabel").textContent =  playerName;

//set scoring variables
let playerWins = 0;
let computerWins = 0;

//function play round
function playRound(playerChoice) {
    console.log('playuer has picked' + playerChoice);

    //Get computer choice
    let randomNumber = Math.floor(Math.random()*3);
    let computerChoice ;

    switch (randomNumber) {
        case 0:
            computerChoice = 'Rock';
            break;
        case 1:
            computerChoice = 'Paper';
            break;
        case 2:
            computerChoice = 'Scissors';
            break;
    }
    console.log("computerChoice " + computerChoice);

    //show choices as images on screen
    document.getElementById('playerImg').src = "images/" + playerChoice + ".svg"
    document.getElementById('computerImg').src = "images/" + computerChoice + ".svg"
}