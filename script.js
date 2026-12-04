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

      if (randomNumber === 0) {
          computerChoice = "Rock";
      } else if (randomNumber === 1) {
          computerChoice = "Paper";
      } else {
          computerChoice = "Scissors";
      };

    console.log("Computer picked: " + computerChoice);

    //show choices as images on screen
    document.getElementById('playerImg').src = "images/" + playerChoice + ".svg"
    document.getElementById('computerImg').src = "images/" + computerChoice + ".svg"

    let winner
    
    if (playerChoice === computerChoice) {
        winner = 'tie'
    } else if ( (playerChoice === 'Rock' && computerChoice === 'Scissors') || (playerChoice === 'Paper' && computerChoice === 'Rock') || (playerChoice === 'Scissors' && computerChoice === 'Paper') ) {
        winner = 'player'
        playerWins++
    } else {
        winner = 'computer'
        computerWins++
    }

    console.log('The winner is ' + winner)
    console.log(playerWins, computerWins)

}
