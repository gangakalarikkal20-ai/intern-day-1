// Output Container
const output = document.getElementById("output");

// =================================
// Variables & Data Types
// =================================
function showVariables() {

    let name = "Antonio";
    const age = 20;
    let isStudent = true;

    output.innerHTML = `
        <h2>📋 Variables & Data Types</h2>
        <br>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Type:</strong> ${typeof name}</p>

        <br>

        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Type:</strong> ${typeof age}</p>

        <br>

        <p><strong>Student:</strong> ${isStudent}</p>
        <p><strong>Type:</strong> ${typeof isStudent}</p>
    `;
}

// =================================
// Even / Odd Checker
// =================================
function checkEvenOdd() {

    let num = Number(prompt("Enter a Number"));

    if (isNaN(num)) {

        output.innerHTML = `
            <h2>⚠ Invalid Input</h2>
            <p>Please enter a valid number.</p>
        `;
        return;
    }

    let result =
        num % 2 === 0
            ? "✅ Even Number"
            : "🔴 Odd Number";

    output.innerHTML = `
        <h2>🔢 Even / Odd Checker</h2>
        <br>
        <p><strong>Entered Number:</strong> ${num}</p>
        <p><strong>Result:</strong> ${result}</p>
    `;
}

// =================================
// Fizz Program
// =================================
function runFizz() {

    let result = "";

    for (let i = 1; i <= 20; i++) {

        if (i % 3 === 0) {
            result += "Fizz ";
        } else {
            result += i + " ";
        }
    }

    output.innerHTML = `
        <h2>⚡ Fizz Program (1 - 20)</h2>
        <br>
        <p>${result}</p>
    `;
}

// =================================
// Number Guessing Game (3 Chances)
// =================================
function guessGame() {

    const secretNumber =
        Math.floor(Math.random() * 10) + 1;

    let won = false;
    let attempts = [];

    for (let i = 1; i <= 3; i++) {

        let guess = Number(
            prompt(
                `Attempt ${i}/3\nGuess a number between 1 and 10`
            )
        );

        if (isNaN(guess)) {
            alert("Please enter a valid number.");
            i--;
            continue;
        }

        attempts.push(guess);

        if (guess === secretNumber) {
            won = true;
            break;
        }
    }

    if (won) {

        output.innerHTML = `
            <h2>🎉 Congratulations!</h2>
            <br>
            <p>You guessed the number correctly.</p>

            <p>
                <strong>Secret Number:</strong>
                ${secretNumber}
            </p>

            <p>
                <strong>Your Attempts:</strong>
                ${attempts.join(", ")}
            </p>

            <p>🏆 You Win!</p>
        `;

    } else {

        output.innerHTML = `
            <h2>❌ Game Over</h2>
            <br>

            <p>
                <strong>Your Attempts:</strong>
                ${attempts.join(", ")}
            </p>

            <p>
                <strong>Secret Number:</strong>
                ${secretNumber}
            </p>

            <p>Better luck next time!</p>
        `;
    }
}