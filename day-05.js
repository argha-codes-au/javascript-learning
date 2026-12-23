//task 1: greeting function
function greetUser(name) {
    console.log(`hello ${name}, welcome to javascript`);
}
greetUser("Argha Nag");
greetUser("John");

//task 2: addition function
function addNumbers(num1, num2){
    return num1 + num2;
}
let result = addNumbers(25, 35);
console.log("Addition result: " + result);

//task 3: even or odd function
function checkEvenOdd(number){
    if(number % 2 === 0){
        console.log(number + " is even");
    } else {
        console.log(number + " is odd");
    }
}
checkEvenOdd(20);
checkEvenOdd(17);
checkEvenOdd(100);

//task 4: Calculator
function add(num1, num2){
    return num1 + num2;
}
function subtract(num1, num2){
    return num1 - num2;
}
function multiply(num1, num2){
    return num1 * num2;
}
function divide(num1, num2){
    if(num2 === 0){
        console.log("Error: Division by zero is not allowed.");
        return null;
    }
    return num1 / num2;
}
result = add(10, 5);
console.log("Addition: " + result);
result = subtract(10, 5);
console.log("Subtraction: " + result);
result = multiply(10, 5);
console.log("Multiplication: " + result);
result = divide(10, 5);
console.log("Division: " + result);
result = divide(10, 0); // Testing division by zero
console.log("Division by zero: " + result);

//task 5: arrow function
const calculateSquare = (num) => {
    return num * num;
}
let square = calculateSquare(5);
console.log("Square of 5: " + square);

//task 6: student grade calculator
function calculateGrade(marks){
    if(marks >= 80 && marks <= 100){
        return "HD";
    }else if(marks >= 70){
        return "DI";
    }else if(marks >= 60){
        return "CR";
    }else if(marks >= 50){
        return "PA";
    }else{
        return "NN";
    }
}
let studentMarks = 85;
let grade = calculateGrade(studentMarks);
console.log("Student grade for marks " + studentMarks + ": " + grade);