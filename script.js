let randomNumber;
let attempts;

function startGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;

    document.getElementById("startScreen").classList.remove("active");
    document.getElementById("gameScreen").classList.add("active");

    document.getElementById("attemptCount").textContent = attempts;
    showMessage("Enter a number between 1 and 100", "start");
}

function checkGuess() {
    const guess = Number(document.getElementById("guessInput").value);
    if (!guess || guess < 1 || guess > 100) {
        showMessage("Please enter a valid number!", "high");
        return;
    }

    attempts++;
    document.getElementById("attemptCount").textContent = attempts;

    if (guess === randomNumber) {
        endGame();
    } else if (guess < randomNumber) {
        showMessage("Too Low! Try a higher number.", "low");
    } else {
        showMessage("Too High! Try a lower number.", "high");
    }
}

function endGame() {
    const score = Math.max(100 - attempts * 10, 0);

    document.getElementById("gameScreen").classList.remove("active");
    document.getElementById("resultScreen").classList.add("active");

    document.getElementById("finalAttempts").textContent = attempts;
    document.getElementById("score").textContent = score;
}

function restartGame() {
    document.getElementById("resultScreen").classList.remove("active");
    document.getElementById("startScreen").classList.add("active");
}

function showMessage(text, type) {
    const msg = document.getElementById("message");
    msg.textContent = text;
    msg.className = "message " + type;
}
