let numberQueue = [1, 2, 3, 4, 5, 6];
console.log(numberQueue.length);

numberQueue.push(7); // puts the element at the end of the array
console.log(numberQueue);

numberQueue.pop(); // removes the element at the end of the array
console.log(numberQueue);

numberQueue.unshift(0); // puts the element at the start of the array
console.log(numberQueue);

numberQueue.shift(); // removes the element at the start of the array
console.log(numberQueue);

let coordinatePairs = [
    [1, 5],
    [1, 6]
];
coordinatePairs.push([2, 5]);
console.log(coordinatePairs);

function logArithmeticSummary(firstNum, secondNum) {
    console.log(firstNum + secondNum);
    console.log(firstNum - secondNum);
    console.log(firstNum * secondNum);
    console.log(firstNum / secondNum);
    console.log(firstNum % secondNum);
}
logArithmeticSummary(22, 7);

function findFirstMatchIndex(targetValue) {
    let candidateList = [4, 2, 3, 4, 5, 6];
    for (let index = 0; index < numberQueue.length; index++) {
        if (candidateList[index] == targetValue) {
            console.log(index);
            break;
        }
    }
}
findFirstMatchIndex(4);

function buildGreeting() {
    return "hello, how are you?";
}
console.log(buildGreeting());

function renderStarSteps(rowCount) {
    for (let row = 1; row <= rowCount; row++) {
        let starRow = " ";
        for (let col = 1; col <= row; col++) {
            starRow = starRow + "*";
        }
        console.log(starRow);
    }
}
renderStarSteps(5);

var announceGreeting = () => {
    console.log("hii");
};
announceGreeting();