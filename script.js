const h1 = document.getElementById('h1');
h1.style.textAlign = 'center';
const div = document.getElementById('btnDiv');
div.style.display = 'flex';
div.style.justifyContent = 'center';
div.style.alignItems = 'center';
const rock = document.getElementById('rock');
const paper = document.getElementById('paper');
const scissors = document.getElementById('scissors');
const results = document.getElementById('results');
let humanChoice;


// when I press any button, my choice is automatically assigned
// 

// Make a function that randomly returns 0, 1, or 2
// Then change function to return "rock", "paper", and "scissors" instead of integers
function getComputerChoice() {
    let computerChoice = (Math.floor(Math.random() * 3));
    if (computerChoice === 0) {
        console.log('r')
        return "rock";
    } if (computerChoice ===1) {
        console.log('p')
        return "paper";
    } if (computerChoice === 2) {
        console.log('s')
        return "scissors";
    }
}

// getComputer choice runs at page load
// when a button is clicked, it creates the corresponding variable
// playRound function is immediately run and compares button choice with computer choice
// and returns a string
// tally is automatically updated and a result is given after 5 rounds
// right after button is pressed, getComputerChoice is automatically ran again

rock.addEventListener('click', function() {
    humanChoice = 'rock';
    // getComputerChoice();
    playRound(getComputerChoice(), humanChoice);
    scoreTally();
})

paper.addEventListener('click', function() {
    humanChoice = 'paper';
    // getComputerChoice();
    playRound(getComputerChoice(), humanChoice);
    scoreTally();
})

scissors.addEventListener('click', function() {
    humanChoice = 'scissors';
    // getComputerChoice();
    playRound(getComputerChoice(), humanChoice);
    scoreTally();
})

// function getHumanChoice() {
//     // let humanChoice = (prompt("Rock, paper or scissors").toLowerCase())
//     if (humanChoice === "rock") {
//         return "rock";
//     } if (humanChoice === "paper") {
//         return "paper";
//     } if (humanChoice === "scissors") {
//         return "scissors";
//     } 
// }


// Make function that takes getComputerChoice and getHumanChoice as arguments, and compares them to each other to get a winner
// Add score tally by incrementing humanScore and computerScore

// function playGame() {

    let humanScore = 0;
    let computerScore = 0;
    let tieScore = 0;
    // const humanSelection = getHumanChoice();
    // const computerSelection = getComputerChoice();

    function playRound(computerChoice, humanChoice) {
        // create list that outputs the result of each round
        const li = document.createElement('li');
        if (computerChoice === "rock" && humanChoice === "paper") {
            (humanScore += 1)
            console.log('You win. Paper beats rock!');
            li.textContent = `You win. Paper beats rock! 
                Score -> You: ${humanScore} Computer ${computerScore}`;

        } else if (computerChoice === "rock" && humanChoice === "scissors") {
            (computerScore += 1)
            console.log('You lose. Rock beats scissors!');
            li.textContent = `You lose. Rock beats scissors! 
                Score -> You: ${humanScore} Computer ${computerScore}`;
        } else if (computerChoice === "scissors" && humanChoice === "paper") {
            (computerScore += 1)
            console.log('You lose. Scissors beats paper!');
            li.textContent = `You lose. Scissors beats paper! 
                Score -> You: ${humanScore} Computer ${computerScore}`;
        } else if (computerChoice === "paper" && humanChoice === "scissors") {
            (humanScore += 1)
            console.log('You win. scissors beats paper!');
            li.textContent = `You win. scissors beats paper!
                Score -> You: ${humanScore} Computer ${computerScore}`;
        } else if (computerChoice === "scissors" && humanChoice === "rock") {
            (humanScore += 1)
            console.log('You win. rock beats scissors!')
            li.textContent = `You win. rock beats scissors! 
                Score -> You: ${humanScore} Computer ${computerScore}`;
        } else if (computerChoice === "paper" && humanChoice === "rock") {
            (computerScore += 1)
            console.log('You lose. Paper beats rock! ')
            li.textContent = `You lose. Paper beats rock! 
                Score -> You: ${humanScore} Computer ${computerScore}`;
        } else {
            (tieScore +=1)
            console.log('tie! You both played the same thing!')
            li.textContent = `It's a tie! You both played the same thing! 
                Score -> You: ${humanScore} Computer ${computerScore}`;
        }
        results.appendChild(li)

    }

    function scoreTally() {
        const li = document.createElement('li');
        if (tieScore + humanScore + computerScore === 5) {
            if (humanScore > computerScore) {
                li.textContent = `**You beat the computer! Good job!**`;
            } else if (humanScore < computerScore) {
                li.textContent = `**You lost to the computer! Better luck next time!**`;
            } else {
                li.textContent = `**You tied with the computer!**`;
            }
            results.appendChild(li)
        }
        
    }

//     console.log(playRound(getComputerChoice(),getHumanChoice()));
//     console.log(playRound(getComputerChoice(),getHumanChoice()));
//     console.log(playRound(getComputerChoice(),getHumanChoice()));
//     console.log(playRound(getComputerChoice(),getHumanChoice()));
//     console.log(playRound(getComputerChoice(),getHumanChoice()));
//     console.log(scoreTally())
// }

// playGame()
// getComputerChoice()







