const words = [
    "python",
    "computer",
    "developer",
    "science",
    "internet",
    "hangman",
    "keyboard",
    "monitor"
];

const hangman = [
`
 +---+
 |   |
     |
     |
     |
     |
=========
`,
`
 +---+
 |   |
 O   |
     |
     |
     |
=========
`,
`
 +---+
 |   |
 O   |
 |   |
     |
     |
=========
`,
`
 +---+
 |   |
 O   |
/|   |
     |
     |
=========
`,
`
 +---+
 |   |
 O   |
/|\\  |
     |
     |
=========
`,
`
 +---+
 |   |
 O   |
/|\\  |
/    |
     |
=========
`,
`
 +---+
 |   |
 O   |
/|\\  |
/ \\  |
     |
=========
`
];

const maxLives = 6;

let word = "";
let guessed = [];
let wrong = 0;

function startGame() {

    word = words[Math.floor(Math.random() * words.length)];

    guessed = [];
    wrong = 0;

    document.getElementById("message").innerHTML = "";
    document.getElementById("letter").disabled = false;

    updateGame();
}

function updateGame() {

    document.getElementById("drawing").textContent = hangman[wrong];

    let display = "";

    for (let letter of word) {
        if (guessed.includes(letter)) {
            display += letter + " ";
        } else {
            display += "_ ";
        }
    }

    document.getElementById("word").innerHTML = display;

    // ❤️ Lives Display
    let lives = maxLives - wrong;
    let hearts = "";

    for (let i = 0; i < lives; i++) {
        hearts += "❤️ ";
    }

    for (let i = 0; i < wrong; i++) {
        hearts += "🖤 ";
    }

    document.getElementById("lives").innerHTML = hearts;

    document.getElementById("usedLetters").innerHTML =
        "Used Letters: " + guessed.join(", ");

    // Win
    if (!display.includes("_")) {
        document.getElementById("message").innerHTML =
            "🎉 Congratulations! You Win!";
        document.getElementById("letter").disabled = true;
    }

    // Lose
    if (wrong >= maxLives) {
        document.getElementById("message").innerHTML =
            "💀 Game Over! The word was: <b>" + word + "</b>";
        document.getElementById("letter").disabled = true;
    }
}

function guessLetter() {

    if (wrong >= maxLives) return;

    let input = document.getElementById("letter");
    let letter = input.value.toLowerCase();

    input.value = "";
    input.focus();

    if (letter === "" || guessed.includes(letter) || !/[a-z]/.test(letter)) {
        return;
    }

    guessed.push(letter);

    if (!word.includes(letter)) {
        wrong++;
    }

    updateGame();
}

// Press Enter to guess
document.getElementById("letter").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        guessLetter();
    }
});

// Start the first game
startGame();