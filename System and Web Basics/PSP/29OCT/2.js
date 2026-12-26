/* 2.js */
const counterDisplay = document.querySelector("#counter-value");
const incrementButton = document.querySelector("#increment-btn");
const decrementButton = document.querySelector("#decrement-btn");

let count = 0;

incrementButton.addEventListener("click", function () {
    count++;
    counterDisplay.innerText = count;
});

decrementButton.addEventListener("click", function () {
    count--;
    counterDisplay.innerText = count;
});