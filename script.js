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
            computerChoice = "Rock";
            break;
        case 1:
            computerChoice = "Paper";
            break;
        case 2:
            computerChoice = "Scissors";
            break;
    };

    console.log("Computer picked: " + computerChoice);

    //show choices as images on screen
    document.getElementById('playerImg').src = "images/" + playerChoice + ".svg"
    document.getElementById('computerImg').src = "images/" + computerChoice + ".svg"

    let winner
    
    switch (playerChoice, computerChoice) {
        case (playerChoice === computerChoice):
            winner = 'tie'
            document.getElementById('roundResult').textContent = `${playerName.toUpperCase()} picked ${playerChoice.toLowerCase()}. Computer picked ${computerChoice.toLowerCase()}. Its a tie.`
            break;
        case ( (playerChoice === 'Rock' && computerChoice === 'Scissors') || (playerChoice === 'Paper' && computerChoice === 'Rock') || (playerChoice === 'Scissors' && computerChoice === 'Paper') ):
            winner = 'player'
        playerWins++
        document.getElementById('playerScore').textContent = playerWins
        document.getElementById('roundResult').textContent = `${playerName.toUpperCase()} picked ${playerChoice.toLowerCase()}. Computer picked ${computerChoice.toLowerCase()}. ${playerName.toUpperCase()} wins`
    }

    /*if (playerChoice === computerChoice) {
        winner = 'tie'
        document.getElementById('roundResult').textContent = playerName.toUpperCase() + ' picked ' + playerChoice.toLowerCase() + '. Computer picked ' + computerChoice.toLowerCase() + '. Its a tie.'
    } else if ( (playerChoice === 'Rock' && computerChoice === 'Scissors') || (playerChoice === 'Paper' && computerChoice === 'Rock') || (playerChoice === 'Scissors' && computerChoice === 'Paper') ) {
        winner = 'player'
        playerWins++
        document.getElementById('playerScore').textContent = playerWins
        document.getElementById('roundResult').textContent = playerName.toUpperCase() + ' picked ' + playerChoice.toLowerCase() + '. Computer picked ' + computerChoice.toLowerCase() + '. ' + playerName.toUpperCase() + ' wins.'
    } else {
        winner = 'computer'
        computerWins++
        document.getElementById('computerScore').textContent = computerWins
        document.getElementById('roundResult').textContent = playerName.toUpperCase() + ' picked ' + playerChoice.toLowerCase() + '. Computer picked ' + computerChoice.toLowerCase() + '. Computer wins.'
    }*/

    console.log('The winner is ' + winner)
    

    console.log(playerWins, computerWins)

    if (playerWins === 2) {
        document.getElementById('winMessage').textContent = 'Series over, ' + playerName + ' wins!'
        document.getElementById('winBanner').classList.remove("d-none")
        document.getElementById('choiceButtons').classList.add('d-none')
    } else if  (computerWins === 2) {
        document.getElementById('winMessage').textContent = 'Series over, comupter wins!'
        document.getElementById('winBanner').classList.remove("d-none")
        document.getElementById('choiceButtons').classList.add('d-none')
    }

}

function resetGame() {
    playerWins = 0
    computerWins = 0
    document.getElementById('playerScore').textContent = playerWins
    document.getElementById('computerScore').textContent = computerWins
    document.getElementById('playerImg').src = 'images/mystery.svg'
    document.getElementById('computerImg').src = 'images/mystery.svg'
    document.getElementById('winBanner').classList.add('d-none')
    document.getElementById('choiceButtons').classList.remove('d-none')
}