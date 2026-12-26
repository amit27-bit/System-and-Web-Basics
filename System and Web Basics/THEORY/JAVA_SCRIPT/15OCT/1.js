console.log("hello");

var firstName = "Stephen";
var lastName = "Curry";
console.log(firstName + " " + lastName);

var jerseyNumber = 15;
var jerseyBonus = 15;
console.log(jerseyNumber + jerseyBonus);

var contactEmail = "steph@gmail.com"; // with var you can declare a name and the latest declaration of the same name will be considered
console.log(contactEmail);
console.log(`${firstName} ${lastName}`); // alternate of "+" sign to add number or print a name

let score = 20;
score = 50;
console.log(score); // let cannot declare the same name again but can reassign the value

const baseLimit = 40; // const cannot declare same name or reassign value in the same name again
console.log(baseLimit);