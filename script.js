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
    console.log('playuer has picked' + playerChoice)
}