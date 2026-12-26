let numberList = [1, 2, 3, 4, 5, 6];

for (let index in numberList) {
    console.log(index);
}

for (let item of numberList) { // of looks at value
    console.log(item);
}

for (let value of numberList) {
    if (value % 2 == 0) {
        console.log("even");
    } else {
        console.log("odd");
    }
}

let studentProfile = { // this is an object
    firstName: "om",
    lastName: "jain",
    age: "18"
};

console.log(studentProfile.age);
console.log(studentProfile.firstName);
console.log(studentProfile.lastName);
console.log(studentProfile); // entire object is printed as it is

let nestedMatrix = [1, 2, 3, 4, 5, [6, 7, 8]];
console.log(nestedMatrix[5][1]);

for (let row = 1; row <= 5; row++) {
    let starLine = "";
    for (let col = 1; col <= row; col++) {
        starLine += "*";
    }
    console.log(starLine);
}

for (let row = 1; row <= 5; row++) {
    let padding = " ";
    let starLine = "";
    for (let offset = 4; offset >= 0; offset--) {
        console.log(padding -= " ");
    }
    for (let col = 1; col <= row; col++) {
        starLine += "*";
    }
    console.log("star");
}