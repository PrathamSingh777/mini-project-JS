let game = [];
let usrr = [];
let bttn = ["one", "two", "three", "four"];
let started = false;
let level = 0;
let h2 = document.querySelector("h2");
let h4 = document.querySelector("h4");

// Buttons disabled at start until keypress
disableButtons();

document.addEventListener("keypress", function () {
    if (!started) {
        started = true;
        levelup();
    }
});

function flashButton(colorClass) {
    let button = document.querySelector(`.${colorClass}`);
    button.classList.add("flash");
    setTimeout(function () {
        button.classList.remove("flash");
    }, 300);
}

// FIX: Play the ENTIRE sequence, not just the new button
function levelup() {
    usrr = [];
    level++;
    h2.innerText = `Level ${level}`;
    h4.innerText = "";

    let randIndex = Math.floor(Math.random() * 4);
    let randColor = bttn[randIndex];
    game.push(randColor);

    disableButtons(); // prevent clicking while sequence plays

    game.forEach(function (color, index) {
        setTimeout(function () {
            flashButton(color);
            // Re-enable buttons after last flash finishes
            if (index === game.length - 1) {
                setTimeout(enableButtons, 500);
            }
        }, (index + 1) * 700); // 700ms gap between each flash
    });

    console.log("Game pattern:", game);
}

function disableButtons() {
    document.querySelectorAll(".btn").forEach(btn => {
        btn.style.pointerEvents = "none";
    });
}

function enableButtons() {
    document.querySelectorAll(".btn").forEach(btn => {
        btn.style.pointerEvents = "auto";
    });
}

function userFlash(colorClass) {
    let button = document.querySelector(`.${colorClass}`);
    button.classList.add("user");
    setTimeout(function () {
        button.classList.remove("user");
    }, 300);
}

function handleUserClick() {
    let clickedColor = this.classList[1]; // 'one', 'two', etc.
    usrr.push(clickedColor);
    userFlash(clickedColor);
    checkAnswer(usrr.length - 1);
}

function checkAnswer(currentIndex) {
    if (usrr[currentIndex] === game[currentIndex]) {
        if (usrr.length === game.length) {
            setTimeout(levelup, 1000);
        }
    } else {
        h2.innerText = "Game Over! Press any key to restart.";
        document.body.style.backgroundColor = "red";
        setTimeout(function () {
            document.body.style.backgroundColor = "white";
        }, 250);
        h4.innerText = `Your Score: ${level - 1}`;
        resetGame();
    }
}

function resetGame() {
    game = [];
    usrr = [];
    started = false;
    level = 0;
    disableButtons(); // disable again until next keypress
}

// Attach click listeners to all buttons
let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", handleUserClick);
}
