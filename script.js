let playerName



//set scoring variables including amount needed to win
let playerWins = 0;
let computerWins = 0;
let bestOf;

//shows more round options
function reveal(object) {
    if (document.getElementById(object).classList.contains('d-none')) {
        document.getElementById(object).classList.remove('d-none')
    } else {
        document.getElementById(object).classList.add('d-none')
    }
}

function setBestOf(number) {
    bestOf = number
}

//reset everything
function resetGame(roundCount = bestOf) {
    playerWins = 0
    computerWins = 0
    document.getElementById('playerScore').textContent = playerWins
    document.getElementById('computerScore').textContent = computerWins
    updateChoiceImage('playerImg', 'mystery')
    updateChoiceImage('computerImg', 'mystery')
    document.getElementById('winBanner').classList.add('d-none')
    document.getElementById('choiceButtons').classList.remove('d-none')
    bestOf = roundCount
    document.getElementById('bestOf').textContent = `Best of ${roundCount}`
    document.getElementById('lead').textContent = `First to win ${Math.ceil(roundCount/2)} rounds takes the series.`
    document.getElementById('moreRounds').classList.add('d-none')
    document.querySelector(':root').style.setProperty('--main-color', '#4800ce')
}

function start() {
    //Get user name
    playerName = document.getElementById('userName').value
    if (playerName === "" || playerName === null) {
        playerName = "Idiot";
    };
    //change the username in the html
    document.getElementById("greeting").textContent = `Welcome, ${playerName}!`;
    document.getElementById("playerLabel").textContent =  playerName;

    resetGame()
    reveal('startPopup')
}

function updateChoiceImage(imageId, choice) {
    const image = document.getElementById(imageId)
    image.classList.remove("choice-change")
    image.src = `images/${choice}.svg`
    void image.offsetWidth
    image.classList.add("choice-change")
}

//function play round
function playRound(playerChoice) {
    console.log(`Player picked: ${playerChoice}`);

    //Get computer choice
    let randomNumber = Math.floor(Math.random()*3);
    let computerChoice;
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

    console.log(`Computer picked: ${computerChoice}`);

    //show choices as images on screen
    updateChoiceImage('playerImg', playerChoice);
    updateChoiceImage('computerImg', computerChoice);

    let winner
    
    //decides the winner
    if (playerChoice === computerChoice) {
        winner = 'tie'
        document.getElementById('roundResult').textContent = `${playerName} picked ${playerChoice.toLowerCase()}. Computer picked ${computerChoice.toLowerCase()}. It's a tie.`
    } else if ( (playerChoice === 'Rock' && computerChoice === 'Scissors') || (playerChoice === 'Paper' && computerChoice === 'Rock') || (playerChoice === 'Scissors' && computerChoice === 'Paper') ) {
        winner = 'player'
        playerWins++
        document.getElementById('playerScore').textContent = playerWins
        document.getElementById('roundResult').textContent = `${playerName} picked ${playerChoice.toLowerCase()}. Computer picked ${computerChoice.toLowerCase()}. ${playerName} wins.`
    } else {
        winner = 'computer'
        computerWins++
        document.getElementById('computerScore').textContent = computerWins
        document.getElementById('roundResult').textContent = `${playerName} picked ${playerChoice.toLowerCase()}. Computer picked ${computerChoice.toLowerCase()}. Computer wins.`
    }

    console.log(`Winner is: ${winner}`)
    

    console.log(playerWins, computerWins)

    //decide series winner
    if (playerWins === Math.ceil(bestOf/2)) {
        document.getElementById('winMessage').textContent = `Series over, ${playerName} wins!`
        document.getElementById('winBanner').classList.remove("d-none")
        document.getElementById('choiceButtons').classList.add('d-none')
        document.querySelector(':root').style.setProperty('--main-color', 'var(--win-color)')
    } else if  (computerWins === Math.ceil(bestOf/2)) {
        document.getElementById('winMessage').textContent = `Series over, computer wins!`
        document.getElementById('winBanner').classList.remove("d-none")
        document.getElementById('choiceButtons').classList.add('d-none')
        document.querySelector(':root').style.setProperty('--main-color', 'var(--lose-color)')
    }

}

