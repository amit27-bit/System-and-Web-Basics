// Can manipulate HTML and CSS using JavaScript without messing with them in their own code
let primaryHeading = document.getElementById("greeting-primary");
primaryHeading.style.color = "red";
primaryHeading.innerText = "byeee!!!";

let greetingBadges = document.getElementsByClassName("greeting-badge");
greetingBadges[0].style.color = "blue"; // for class all data are put into array so we have to access the array hence the element at 0th index
for (let badge of greetingBadges) {
    badge.style.color = "purple";
}

let queriedPrimary = document.querySelector("#greeting-primary"); // # for id and . for class
queriedPrimary.style.color = "green";

let queriedAllPrimary = document.querySelectorAll("#greeting-primary"); // if we use all, it becomes an array and therefore we have to use a loop
for (let node of queriedAllPrimary) {
    node.style.color = "orange";
}

let firstHeading = document.querySelector("h2");
greetingBadges.innerText = "byeeee???";
// console.log(greetingBadges.innerText);

let toggleButton = document.querySelector("button");
toggleButton.style.borderRadius = "8px";

let pageBody = document.querySelector("body");
// toggleButton.onclick = function () {
//     pageBody.style.background = "linear-gradient(90deg, blue, yellow)";
//     pageBody.style.transition = "5s";
// };

let isPrimaryGradient = true;
toggleButton.onclick = function () {
    if (isPrimaryGradient) {
        pageBody.style.background = "linear-gradient(90deg, blue, yellow)";
        isPrimaryGradient = false;
    } else {
        pageBody.style.background = "linear-gradient(90deg, red, purple)";
        isPrimaryGradient = true;
    }
};