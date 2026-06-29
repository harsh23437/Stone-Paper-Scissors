let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
// FIXED: Quotes lagaye hain idhar
const userscorepara = document.querySelector("#user-score");
const compcorepara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
};

const drawGame = () => {
    console.log("Game Was Draw");
    msg.innerText = "Game Was Draw, Play Again";
    msg.style.backgroundColor = "#081b31";
};

const showWinner = (userWin, userchoice, compchoice) => {
    if (userWin) {
        userScore++;
        // FIXED: Bina quotes ke actual variable assign kiya hai
        userscorepara.innerText = userScore; 
        console.log("you winner");
        msg.innerText = `You Win! Your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compScore++;
        // FIXED: Bina quotes ke actual variable assign kiya hai
        compcorepara.innerText = compScore; 
        console.log("you lose");
        msg.innerText = `You Lose! ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
};

const playGame = (userchoice) => {
    console.log("user choice = ", userchoice);
    const compChoice = genCompChoice();
    console.log("computer choice = ", compChoice);

    if (userchoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;

        if (userchoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userchoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }

        showWinner(userWin, userchoice, compChoice);
    }
};

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playGame(userchoice);
    });
});