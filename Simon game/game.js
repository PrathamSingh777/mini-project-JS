let game = [];
let usrr = [];

let bttn = ["one", "two", "three", "four"];
let started = false;
let level = 0;

let h2 = document.querySelector("h2");
let h4 = document.querySelector("h4");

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

function levelup() {
    usrr = [];
    level++;
    h2.innerText = `Level ${level}`;
    h4.innerText = "";

    let randIndex = Math.floor(Math.random() * 4);
    let randColor = bttn[randIndex];
    game.push(randColor);

    flashButton(randColor);
    console.log("Game pattern:", game);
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
}

// Attach event listeners to all buttons
let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", handleUserClick);
}
