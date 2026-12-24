//create an array
let programmingLanguages = ["Java", "JavaScript", "Python", "C++", "SQL"];
for(let programmingLanguage of programmingLanguages){
    console.log(programmingLanguage);
}
//print first element
console.log(programmingLanguages[0]);
//print last element
console.log(programmingLanguages[programmingLanguages.length - 1]);
//print total number of languages
console.log(programmingLanguages.length);

//task 2: array manipulation
let numbers = [10, 20, 30, 40, 50];
//add 60 using push
numbers.push(60);
console.log("After push: " + numbers);

//remove last element using pop
numbers.pop();
console.log("After pop: " + numbers);
//add 5 at the beginning using unshift
numbers.unshift(5);
console.log("After unshift: " + numbers);
//remove first element using shift
numbers.shift();
console.log("After shift: " + numbers);
//check if 30 is present in the array using includes
console.log(numbers.includes(30));

//task 3: loop through an array
let nums = [2,3,4,2,3,4,5,5,6,4];
for(let num of nums){
    console.log(num);
}
//calculate sum
let sum = 0;
for(let num of nums){
    sum += num;
}
console.log("Sum: " + sum);
//count even numbers
let count = 0;
for(let num of nums){
    if(num % 2 === 0)count++;
}
console.log("Even numbers: " + count);

//create an object
let student = {
    name: "Argha",
    university: "RMIT",
    age: 19,
    course: "Bachelor of software engineering",
    country: "Bangladesh"
};
console.log(student);
console.log(student.name);
console.log(student.university);
student.age = 20;
student.email = "student.email.au";
console.log(student.age);
console.log(student.email);

//array of objects
let products = [{
    name: "laptop",
    price: 1000,
    category: "old"
},{
    name: "keyboard",
    price: 50,
    category: "new"
},{
    name: "Mouse",
    price: 20,
    category: "brand new"
}];
for(let product of products){
    console.log(product.name);
}
for(let product of products){
    console.log(product.price);
}
let totalPrice = 0;
for(let product of products){
    totalPrice += product.price;
}
console.log("Total price: " + totalPrice);

//mini challenge: creating an array of students with name and marks in it 
let students = [{
    name: "Argha",
    marks: 95
},{
    name: "John",
    marks: 80
},{
    name: "Jane",
    marks: 70
},{
    name: "Doe",
    marks: 60
},{
    name: "Smith",
    marks: 50
}];

for(let student of students){
    console.log(student.name + " scored " + student.marks);
}
let totalMarks = 0;
for(let student of students){
    totalMarks += student.marks;
}
console.log("Average marks: " + totalMarks/students.length);
//find the student with highest marks
let highestMarks = 0;
let topStudent = "";
for(let student of students){
    if(student.marks > highestMarks){
        highestMarks = student.marks;
        topStudent = student.name;
    }
}
console.log("Top student: " + topStudent + " with marks: " + highestMarks); 
//count how many students have passed (marks >= 50)
let passedStudents = 0;
for(let student of students){
    if(student.marks >= 50){
        passedStudents++;
    }
}
console.log("Passed students: " + passedStudents);