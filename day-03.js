//task 1 age eligibility
let age = 20; // Example age
if(age >= 18){
    console.log("Eligiblie");
}
else{
    console.log("Not eligible");
}

//task 2 RMIT grading system
let marks = 75; // Example marks
if(marks >=80 && marks <= 100){
    console.log("HD");
}
else if(marks >=70){
    console.log("DI");
}
else if(marks >= 60){
    console.log("CR");
}
else if(marks >= 50){
    console.log("PA");
}
else {
    console.log("NN");
}
//task 3 login system
let username = "argha"; // example username
let password = "12345"; // example password

if(username === "argha" && password === "12345"){
    console.log("Login successful");
}
else{
    console.log("login failed");
}

// task 4- even or odd
let number = 99; // example number
if(number % 2 === 0 ){
    console.log("Even");
}
else{
    console.log("Odd");
}