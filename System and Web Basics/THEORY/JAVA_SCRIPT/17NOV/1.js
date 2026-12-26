const displayInput = document.querySelector("input");
const keypadButtons = document.querySelectorAll("button");

for (const keyButton of keypadButtons) {
    keyButton.addEventListener("click", function () {
        const keyLabel = keyButton.innerText;

        if (keyLabel === "CLEAR") {
            displayInput.value = "";
        } else if (keyLabel === "=") {
            displayInput.value = eval(displayInput.value);
        } else if (keyLabel === "BACKSPACE") {
            displayInput.value = displayInput.value.slice(0, -1);
        } else {
            displayInput.value += keyLabel;
        }
    });
}