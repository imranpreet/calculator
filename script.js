// Button data + History button + Toggle Color button
const buttons = [
    ["MRC", "pink"], ["M-", "pink"], ["M+", "pink"], ["√", "pink"], ["%", "pink"],
    ["←", "yellow"], ["7", "yellow"], ["8", "yellow"], ["9", "yellow"], ["÷", "yellow"],
    ["CE", "green"], ["4", "green"], ["5", "green"], ["6", "green"], ["×", "green"],
    ["AC", "purple"], ["1", "purple"], ["2", "purple"], ["3", "purple"], ["−", "purple"],
    ["0", "blue"], ["00", "blue"], [".", "blue"], ["=", "blue"], ["+", "blue"],
    ["History", "pink"], // Existing History button
    ["Toggle", "pink"] // New Toggle Color button
];

// Load click sound
const clickSound = new Audio("button.mp3");
clickSound.volume = 0.5;

// History array (load from localStorage if present)
let history = JSON.parse(localStorage.getItem("calcHistory")) || [];

// Toggle state
let isLavender = false;

function createCalculator(containerId, isFunctional) {
    const container = document.getElementById(containerId);

    // Clear container if needed
    container.innerHTML = "";

    // Create heading outside calculator box
 const heading = document.createElement("h2");
heading.textContent = "Calculator";
heading.style.margin = "0 0 20px 0";           // bigger bottom margin for spacing
heading.style.color = "#000000";               // solid black color
heading.style.fontFamily = "Arial, sans-serif";
heading.style.fontWeight = "900";              // very bold
heading.style.fontSize = "32px";               // bigger font size
heading.style.textAlign = "left";
heading.style.textShadow = "2px 2px 5px rgba(0, 0, 0, 0.5)"; // subtle shadow
heading.style.position = "relative";
heading.style.top = "-10px";                    // move heading slightly upward


    container.appendChild(heading);

    // Now create calculator box inside container
    const calc = document.createElement("div");
    calc.className = "calculator";

    const display = document.createElement("div");
    display.className = "display";
    display.textContent = "0";
    calc.appendChild(display);

    const message = document.createElement("div");
    message.className = "temp-message";
    message.style.height = "20px";
    message.style.textAlign = "center";
    message.style.marginBottom = "8px";
    message.style.color = "#4B0082";
    calc.insertBefore(message, display);

    const btnContainer = document.createElement("div");
    btnContainer.className = "buttons";

    buttons.forEach(([text, color]) => {
        const btn = document.createElement("button");
        btn.textContent = text;
        btn.classList.add(color);

        if (text === "Toggle") {
            btn.classList.add("toggle-btn");
        }

        if (isFunctional) {
            btn.addEventListener("click", () => {
                clickSound.currentTime = 0;
                clickSound.play();

                animateButtonClick(btn);

                if (text === "History") {
                    showHistory();
                } else if (text === "Toggle") {
                    toggleButtonColors(calc);
                } else {
                    handleButton(text, display, message);
                }
            });
        }
        btnContainer.appendChild(btn);
    });

    calc.appendChild(btnContainer);
    container.appendChild(calc);
}


// Create calculators
createCalculator("calculator", true);
createCalculator("dummy-calculator", false);

let currentInput = "";

// Handle button logic, added decimal support
function handleButton(val, display, message) {
    const operators = ["+", "−", "×", "÷"];

    function showTempMessage(text) {
        message.textContent = text;
        setTimeout(() => {
            message.textContent = "";
        }, 1500);
    }

    if (val === "AC") {
        currentInput = "";
        display.textContent = "0";
        showTempMessage("Cleared!");
        return;
    }
    if (val === "CE" || val === "←") {
        currentInput = currentInput.slice(0, -1);
        display.textContent = currentInput || "0";
        if(val === "CE") showTempMessage("Entry cleared!");
        return;
    }
    if (val === "=") {
        try {
            // Prevent eval errors with trailing operators or multiple dots
            if (/[+\-×÷.]$/.test(currentInput)) {
                display.textContent = "Error";
                return;
            }

            const result = eval(
                currentInput
                    .replace(/×/g, "*")
                    .replace(/÷/g, "/")
                    .replace(/−/g, "-")
            );

            display.textContent = result;
            history.push(`${currentInput} = ${result}`);
            currentInput = result.toString();

            // Save history to localStorage
            localStorage.setItem("calcHistory", JSON.stringify(history));
        } catch {
            display.textContent = "Error";
        }
        return;
    }
    if (val === "√") {
        try {
            const num = parseFloat(currentInput) || 0;
            const res = Math.sqrt(num);
            display.textContent = res;
            history.push(`√(${num}) = ${res}`);
            currentInput = res.toString();
            localStorage.setItem("calcHistory", JSON.stringify(history));
        } catch {
            display.textContent = "Error";
        }
        return;
    }
    if (val === "%") {
        try {
            const num = parseFloat(currentInput) || 0;
            const res = num / 100;
            display.textContent = res;
            history.push(`${num}% = ${res}`);
            currentInput = res.toString();
            localStorage.setItem("calcHistory", JSON.stringify(history));
        } catch {
            display.textContent = "Error";
        }
        return;
    }
    // Decimal support: prevent multiple dots in one number chunk
    if (val === ".") {
        const parts = currentInput.split(/[\+\−\×\÷]/);
        const lastPart = parts[parts.length - 1];
        if (lastPart.includes(".")) {
            // Already a dot in current number part, ignore
            return;
        }
    }
    if (!isNaN(val) || val === "." || operators.includes(val)) {
        currentInput += val;
        display.textContent = currentInput;
    }
}

// Show history alert
function showHistory() {
    if (history.length === 0) {
        alert("No history yet.");
    } else {
        alert(history.join("\n"));
    }
}

// Animate button click
function animateButtonClick(button) {
    button.style.transform = "scale(0.9)";
    button.style.transition = "transform 0.1s ease";
    setTimeout(() => {
        button.style.transform = "scale(1)";
    }, 100);
}

// Toggle lavender color on buttons and calculator bg + border
function toggleButtonColors(calc) {
    const allButtons = calc.querySelectorAll("button");
    if (!isLavender) {
        allButtons.forEach(btn => {
            btn.style.backgroundColor = "lavender";
            btn.style.color = "#4B0082"; // dark indigo text
            btn.style.boxShadow = "0 0 8px #9370DB"; // subtle glow effect
            btn.style.border = "1px solid #7B68EE";
        });

        document.body.classList.add("lavender-theme");

        calc.style.backgroundColor = "#800080"; // dark purple bg
        calc.style.border = "3px solid #9b30ff"; // purple border
        calc.style.transition = "background-color 0.5s ease, border 0.5s ease";

        isLavender = true;
    } else {
        allButtons.forEach(btn => {
            btn.style.backgroundColor = "";
            btn.style.color = "";
            btn.style.boxShadow = "";
            btn.style.border = "";
        });

        document.body.classList.remove("lavender-theme");

        calc.style.backgroundColor = "rgba(249, 219, 231, 0.85)";
        calc.style.border = "3px solid #e89bb8";
        calc.style.transition = "background-color 0.5s ease, border 0.5s ease";

        isLavender = false;
    }
}

// --- Keyboard support ---
document.addEventListener("keydown", (event) => {
    const key = event.key;

    const keyMap = {
        "Enter": "=",
        "Backspace": "←",
        "Delete": "AC",
        "Escape": "AC",
        "*": "×",
        "/": "÷",
        "-": "−",
        "+": "+",
        ".": ".",
        "%": "%",
    };

    if ((key >= "0" && key <= "9") || Object.keys(keyMap).includes(key)) {
        event.preventDefault();

        const mappedVal = keyMap[key] || key;
        const display = document.querySelector("#calculator .display");
        if (display) {
            clickSound.currentTime = 0;
            clickSound.play();
            handleButton(mappedVal, display, document.querySelector(".temp-message"));
        }
    }
});
