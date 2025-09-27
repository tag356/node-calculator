var rs = require("readline-sync");

//user enters one of these options: "/" "*" "-" "+"
//If the user enters an invalid character, print: "That is not a valid operation" and then restart the program
//After the user enters a valid operation, ask the user, "Please enter the first number"
//The user then enters the first number. If the user enters something that is not a number, print: “This is not a number” and then re-ask the question
//After a valid number is entered, ask the user, "Please enter the second number". Perform the same error handling as before
//Then create a function to perform the proper math operation and print the result as: "The result is: X" where "X" is the actual result

var question = rs.question("What operation would you like to perform? ");

while (
  question !== "/" &&
  question !== "*" &&
  question !== "-" &&
  question !== "+"
) {
  console.log("That is not a valid operation");
  question = rs.question("What operation would you like to perform? ");
}
var firstNum = rs.question("Please enter the first number: ");
while (isNaN(firstNum)) {
  console.log("This is not a number");
  firstNum = rs.question("Please enter the first number: ");
}
var secondNum = rs.question("Please enter the second number: ");
while (isNaN(secondNum)) {
  console.log("This is not a number");
  secondNum = rs.question("Please enter the second number: ");
}

function calculate(num1, num2, operation) {
  if (operation === "+") {
    return Number(num1) + Number(num2);
  } else if (operation === "-") {
    return Number(num1) - Number(num2);
  } else if (operation === "*") {
    return Number(num1) * Number(num2);
  } else if (operation === "/") {
    return Number(num1) / Number(num2);
  }
}

var result = calculate(firstNum, secondNum, question);
console.log("The result is: " + result);
