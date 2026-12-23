//task 1: print numbers from 1 to 20
console.log("Numbers from 1 to 20:");
for(let i = 1; i <= 20; i++){
    console.log(i);
}

//task 2: print even numbers from 1 to 50
console.log("Even numbers from 1 to 50:");
for(let i = 1; i <= 50; i++){
    if(i % 2 === 0){
        console.log(i);
    }
}

//task 3: Multiplication table of 7
console.log("Multiplication table of 7:");
for(let i = 1; i<= 10; i++){
    console.log("7 x " + i + " = "+ (7 * i));
}

//task 4: sum of numbers from 1 to 100
console.log("Sum of numbers from 1 to 100:");
let sum = 0;
for(let i = 1; i <= 100; i++){
    sum += i;
}
console.log(sum);

//task 5: reverse counting from 10 to 1
console.log("Reverse counting from 10 to 1:");
for(let i = 10; i >=1; i--){
    console.log(i);
}

//task 6: stop at a point 
console.log("Counting from 1 to 10, stopping at 7:");
for(let i = 1; i <= 10; i++){
    if(i == 7){break;}
    console.log(i);
}
//skipping 5 till 10
console.log("Counting from 1 to 10, skipping 5:");
for(let i = 1; i <= 10; i++){
    if(i == 5){continue;}
    console.log(i);
}